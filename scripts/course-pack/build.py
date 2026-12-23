#!/usr/bin/env python3
"""Builds the private course-files pack that Rounds can open (macOS).

  python3 scripts/course-pack/build.py <course folder> <output folder>

The course files belong to their publishers and instructors, so the pack is written OUTSIDE this public
repository and must stay private. The site reads it only from the student's own device.
Needs: LibreOffice (soffice), poppler (pdftotext, pdftoppm), Pillow, and Xcode tools (swiftc) for scanned pages.

Pack layout: 8-byte magic "RNDSPACK", 4-byte little-endian header length, JSON header, then WebP images.
"""
import hashlib, html, io, json, os, re, struct, subprocess, sys, zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
SRC, OUT = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
if HERE.parents[1] in [OUT, *OUT.parents]:
    sys.exit("Choose an output folder outside this repository: the pack must never be published.")
WORK = OUT / ".work"
for d in ("files", "pdf", "img", "page"):
    (WORK / d).mkdir(parents=True, exist_ok=True)
DOCS = json.loads((HERE / "docs.json").read_text())
want = {d["sha"]: d for d in DOCS}
run = lambda *a, **k: subprocess.run([str(x) for x in a], check=True, capture_output=True, **k)


def collect():
    """Find every listed file by its hash, inside the folder or its zip files."""
    have = {p.stem for p in (WORK / "files").iterdir()}
    def take(name, data):
        h = hashlib.sha1(data).hexdigest()[:10]
        if h in want and h not in have:
            ext = Path(name).suffix.lower()
            ext = ".pdf" if data[:4] == b"%PDF" else ext
            (WORK / "files" / (h + ext)).write_bytes(data)
            have.add(h)
    for p in sorted(SRC.rglob("*")):
        if set(want) <= have:
            break
        if not p.is_file() or p.stat().st_size > 400e6:
            continue
        if p.suffix.lower() == ".zip":
            z = zipfile.ZipFile(p)
            for i in z.infolist():
                try:
                    if not i.is_dir():
                        take(i.filename, z.read(i))
                except (zipfile.BadZipFile, OSError):
                    pass
        else:
            take(p.name, p.read_bytes())
    for h in set(want) - have:
        print("missing:", want[h]["title"], file=sys.stderr)


def to_pdf(f):
    pdf = WORK / "pdf" / (f.stem + ".pdf")
    if pdf.exists():
        return pdf
    if f.suffix == ".pdf":
        pdf.write_bytes(f.read_bytes())
    elif f.suffix in (".png", ".jpg", ".jpeg"):
        Image.open(f).convert("RGB").save(pdf, resolution=150)
    else:
        run("soffice", "--headless", "--convert-to", "pdf", "--outdir", WORK / "pdf", f)
    return pdf


def notes(f):
    """Speaker notes by slide number."""
    if f.suffix != ".pptx":
        return {}
    z, out = zipfile.ZipFile(f), {}
    rels = dict((re.search(r'Id="([^"]+)"', m)[1], re.search(r'Target="([^"]+)"', m)[1]) for m in re.findall(r"<Relationship [^>]+>", z.read("ppt/_rels/presentation.xml.rels").decode()))
    for n, rid in enumerate(re.findall(r'<p:sldId [^>]*r:id="([^"]+)"', z.read("ppt/presentation.xml").decode()), 1):
        try:
            r = z.read("ppt/slides/_rels/" + os.path.basename(rels[rid]) + ".rels").decode()
        except KeyError:
            continue
        m = re.search(r'Target="[^"]*(notesSlide\d+\.xml)"', r)
        if not m:
            continue
        x = z.read("ppt/notesSlides/" + m[1]).decode("utf8", "ignore")
        paras = []
        for sp in re.findall(r"<p:sp>.*?</p:sp>", x, re.S):
            if 'type="body"' not in sp:
                continue
            for p in re.findall(r"<a:p>.*?</a:p>|<a:p [^>]*>.*?</a:p>", sp, re.S):
                t = html.unescape("".join(re.findall(r"<a:t>([^<]*)</a:t>", p))).strip()
                if t:
                    paras.append(t)
        if paras:
            out[n] = paras
    return out


def boxes(pdf):
    """Text lines per page: [text, x, y, w, h, block] in thousandths of the page."""
    x = run("pdftotext", "-bbox-layout", pdf, "-").stdout.decode("utf8", "ignore")
    pages = []
    for m in re.finditer(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>', x, re.S):
        W, H, lines = float(m[1]), float(m[2]), []
        for b, bl in enumerate(re.findall(r"<block .*?</block>", m[3], re.S)):
            for l in re.finditer(r'<line xMin="([-\d.]+)" yMin="([-\d.]+)" xMax="([-\d.]+)" yMax="([-\d.]+)">(.*?)</line>', bl, re.S):
                t = html.unescape(" ".join(re.findall(r"<word [^>]*>(.*?)</word>", l[5], re.S))).strip()
                a, c, d, e = (float(l[i]) for i in range(1, 5))
                if t:
                    lines.append([t, round(a / W * 1000), round(c / H * 1000), round((d - a) / W * 1000), round((e - c) / H * 1000), b])
        pages.append(lines)
    return pages


def process(f):
    d = want[f.stem]
    done = WORK / "page" / (d["id"] + ".json")
    if done.exists():
        return
    pdf = to_pdf(f)
    lines, nt = boxes(pdf), notes(f)
    tmp = WORK / "img" / d["id"]
    tmp.mkdir(exist_ok=True)
    run("pdftoppm", "-scale-to", "1500", "-jpeg", "-jpegopt", "quality=92", pdf, tmp / "p")
    imgs = sorted(tmp.glob("p-*.jpg"), key=lambda p: int(p.stem.split("-")[1]))
    assert len(imgs) == len(lines), d["id"]
    scan = [i for i, l in enumerate(lines) if sum(len(x[0]) for x in l) < 60]
    if scan:
        out = run(WORK / "ocr", *[imgs[i] for i in scan]).stdout.decode().splitlines()
        for i, o in zip(scan, out):
            got = json.loads(o)
            if sum(len(x[0]) for x in got) > sum(len(x[0]) for x in lines[i]):
                lines[i] = [[*x, n] for n, x in enumerate(got)]
    pages = []
    for i, p in enumerate(imgs):
        im = Image.open(p).convert("RGB")
        im.thumbnail((1280, 1500))
        im.save(tmp / f"{i + 1}.webp", quality=62, method=5)
        pages.append({"w": im.width, "h": im.height, "lines": lines[i], **({"notes": nt[i + 1]} if i + 1 in nt else {})})
        p.unlink()
    done.write_text(json.dumps(pages, ensure_ascii=False))
    print(f"{d['title']}: {len(pages)} pages" + (f", {len(scan)} read by OCR" if scan else ""), flush=True)


def columns(lines):
    """OCR gives loose lines across the page: group them into columns and paragraphs."""
    if len(lines) < 4 or len({l[5] for l in lines}) != len(lines):
        return lines
    groups = []
    for l in sorted(lines, key=lambda l: l[2]):
        best = None
        for g in groups:
            p = g[-1]
            gap = l[2] - (p[2] + p[4])
            if abs(l[1] - p[1]) < 28 and -p[4] * 0.6 < gap < max(p[4], l[4]) * 0.9:
                best = g
        if best is None:
            groups.append(best := [])
        best.append(l)
    return [[*l[:5], i] for i, g in enumerate(groups) for l in g]


collect()
if not (WORK / "ocr").exists():
    run("swiftc", "-O", HERE / "ocr.swift", "-o", WORK / "ocr")
with ThreadPoolExecutor(3) as ex:
    list(ex.map(process, sorted((WORK / "files").iterdir())))

head, blobs, off = {"version": 1, "docs": []}, [], 0
for d in DOCS:
    f = WORK / "page" / (d["id"] + ".json")
    if not f.exists():
        continue
    pages = json.loads(f.read_text())
    for i, p in enumerate(pages):
        p["lines"] = columns(p["lines"])
        b = WORK / "img" / d["id"] / f"{i + 1}.webp"
        n = b.stat().st_size
        p["at"], p["len"] = off, n
        off += n
        blobs.append(b)
    head["docs"].append({k: d[k] for k in ("id", "title", "unit", "mods", "kind")} | {"pages": pages})
h = json.dumps(head, ensure_ascii=False, separators=(",", ":")).encode()
pack = OUT / "rounds-course-files.rounds"
with open(pack, "wb") as o:
    o.write(b"RNDSPACK" + struct.pack("<I", len(h)) + h)
    for b in blobs:
        o.write(b.read_bytes())
print(f"\n{pack}\n{len(head['docs'])} files, {len(blobs)} pages, {pack.stat().st_size / 1e6:.0f} MB")
