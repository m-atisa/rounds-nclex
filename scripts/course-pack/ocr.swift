// Reads text from page images with macOS Vision (runs on this Mac, nothing is uploaded).
// usage: ocr image... -> one JSON line per image: [[text, x, y, w, h], ...] in thousandths of the page, top-left origin
import AppKit
import Vision

for path in CommandLine.arguments.dropFirst() {
  var out: [[Any]] = []
  if let img = NSImage(contentsOfFile: path), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) {
    let req = VNRecognizeTextRequest()
    req.recognitionLevel = .accurate
    req.usesLanguageCorrection = true
    try? VNImageRequestHandler(cgImage: cg).perform([req])
    for o in req.results ?? [] {
      guard let t = o.topCandidates(1).first, t.confidence > 0.3 else { continue }
      let b = o.boundingBox
      out.append([t.string, Int(b.minX * 1000), Int((1 - b.maxY) * 1000), Int(b.width * 1000), Int(b.height * 1000)])
    }
  }
  let data = try! JSONSerialization.data(withJSONObject: out)
  print(String(data: data, encoding: .utf8)!)
  fflush(stdout)
}
