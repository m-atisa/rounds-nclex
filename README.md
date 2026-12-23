# Rounds: NCLEX-RN practice for concept-based nursing

Rounds is a static study site (study guides, flashcards, practice, and timed exams) for a concept-based nursing curriculum. It is written for a North Carolina RN student preparing for the NCLEX-RN. Its main focus is applying knowledge to questions, beyond recall.

**Live site:** https://m-atisa.github.io/rounds-nclex/

## What's on the site

The **32 course modules**, plus the **Vital Signs** and **Dosage Calculation** skills modules, follow the course: **Units 1–8**, then **Leadership & Quality** and **Dosage Calculation**. Grouping is defined in `UNITS` in `src/data/index.ts`.

| Unit | Modules | Route |
| --- | --- | --- |
| **Unit 1 · Vital Signs & Decisions** *(new)* | Vital Signs (clinical skills: temperature, pulse, respirations, SpO₂, blood pressure, MAP) · 36 Clinical Decision Making (Exemplars 36.A–C, nursing process, care plans, prioritizing) | `#/learn/unit-1` |
| **Unit 2 · Infection & Safety** *(new)* | 9 Infection (HAIs, labs, antimicrobials, childhood infections, Exemplars 9.A Cellulitis and 9.H UTI) · 51 Safety (Exemplars 51.A Injury Prevention, 51.C Nurse Safety, 51.D Medication Safety) | `#/learn/unit-2` |
| **Unit 3 · Comfort, Mobility & Senses** *(new)* | 20 Thermoregulation · 18 Sensory Perception (hearing, eye disorders, balance, Ménière, neuropathy) · 13 Mobility · 3 Comfort (pain, pain medications, sleep) | `#/learn/unit-3` |
| **Unit 4 · Oxygenation & Perfusion** *(new)* | 15 Oxygenation · 16 Perfusion (BP, heart failure and rhythm, clot and lipid drugs) · 10 Inflammation · 21 Tissue Integrity (sterile technique, dressings, drains, wound VAC) | `#/learn/unit-4` (old `#/learn/core` links redirect) |
| **Unit 5 · Fluids & Elimination** *(new)* | 6 Fluids & Electrolytes (volume deficit and excess, IV tonicity) · 5 Elimination (tube feeding, enemas, bladder irrigation) | `#/learn/unit-5` |
| **Unit 6 · Health & Communication** | 7 · 23 · 29 · 38 · 41 | `#/learn/unit-6` |
| **Unit 7 · Ethics & Law** | 42 Accountability (42.A Competence) · 44 Ethics (44.A–C) · 49 Legal Issues (49.A–D) | `#/learn/unit-7` |
| **Unit 8 · Culture & Grief** | 24 Culture and Diversity · 27 Grief and Loss (3.B End-of-Life Care) · 30 Spirituality · 31 Stress and Coping | `#/learn/unit-8` |
| **Leadership & Quality** (Professional Nursing Concepts) | 37 · 39 · 43 · 45 · 46 · 47 · 50 | `#/learn/professional` |
| **Dosage Calculation** (skills) | Conversions · Oral · Injections & insulin · Weight-based · IV pump · IV gravity · Infusion time · Dose-based drips · Weight-based drips | `#/learn/dosage`, practice at `#/dosage` |

Module 6 is Fluids & Electrolytes. **Unit 6** is a separate course grouping.

- **Learn**: 204 plain-language lessons. Each opens with **Key points** (a two-minute version), then explains the topic in plain words, with key terms and short numbered parts. Every part starts with a one-sentence **key idea**. Each lesson includes *Common traps*, *How the NCLEX tests this* (a sample question reasoned step by step), a *Worked case*, NCLEX tips, red flags, and self-checks. On wide screens a side rail tracks your place in the lesson.
- **Concept maps** (a tab on every lesson, `#/learn/<module>/<lesson>/map`): one page in the shape that fits the idea: a comparison table, a tree, steps in order, a yes/no decision path, a cause-to-care pathway, a ladder of levels, a cycle, or a hub with linked boxes. Every map ends with *If you see this, do this* cues, the NCLEX priority, and a memory hook, and has ruled lines for notes. Show it filled in or blank (to fill in from memory), type notes on screen (saved in the browser), and print on Letter or 11 × 17 with an optional lined notes page.
- **Reveal answer** (practice, the question bank, and lesson questions; key **R**): shows the answer and why without answering. Revealed questions never count in the score or progress.
- **Study guide beside the answer**: once an answer is shown, a right-hand panel opens the lesson part that teaches it, with the deciding lines highlighted. When a question needs more than one part, up to two extra parts appear below as short highlighted excerpts that expand on request. It opens by itself on wide screens in practice (toggle under the session header) and from a button everywhere else. On phones it is a bottom sheet.
- **Course files** (sidebar, a tab on every lesson, a button on lesson parts, and a button beside every answer): browse and search the original slides, study guides and readings. From a lesson part or an answered question it opens the slide that teaches it, with the supporting lines highlighted. The files themselves are never published: each student adds their own copy once per device (see *Course files* below).
- **Practice**: filter by unit, module, topic, nursing skill, NCSBN clinical-judgment step, format, and difficulty. Content and strategy hints are available, and every option has its own rationale.
- **Exam**: timed, with no hints, flag-and-review, and an optional confidence rating. The report breaks down performance and flags answers that were right but shaky.
- **Mistake review** (after every practice session and exam): step through missed, shaky, or all questions, with your answer beside the correct one and every rationale. **Topics to work on** ranks the topics you missed, each with *Read the lesson* and *Practice this topic*. **Retake** builds a new set from only the topics you missed (unseen and previously missed questions first; exams keep their timing). The Progress page shows the same topic list across all sessions.
- **Answers and score as you go** (toggles under the session header): *Answers* shows right/wrong and every rationale as you answer (in exams, press *Check* to lock and reveal a question). *Score* shows your running percent correct for the questions done so far. Both can be switched on or off at any time. Practice starts with both on, exams with both off, and your choices are remembered for each mode.
- **NUR 111 Final Practice Test** (sidebar, below Vocab; also linked from the Exam page): the course's 300-question practice test word for word, with its answer key and rationales and the options in printed order. Run the full test, one of four 75-question parts, or a random mix, with the same exam settings (timer, confidence, answers and score as you go). Each question is linked to the lesson that teaches it, so the report's *Topics to work on* and *Retake* point at lessons and bank questions. Rebuild the data with `node scripts/import-final-test.mjs <test.pdf> <lesson-map.json>` (the PDF stays out of the repo).
- **Questions**: about 7,900 items in four formats (priority, single best answer, select all that apply, and fill-in calculation). The searchable bank opens with ⌘K. Every item cites its source (for example `Module 49 · Legal Issues · … · pp. 2759–2763`).
- **Flashcards**: spaced re-queueing of missed cards.
- **Dosage calculation** (`#/dosage`): 234 items (214 fill-in calculations typed like NCLEX calculation items, 20 safety-judgment MCQs) across 9 skill sets. Pick weight-based only, IV only, weight-based + IV, no IV, or any mix, in practice or timed exam mode. Each answer shows a worked solution and flags leading/trailing-zero habits and ×1,000 / ×60 / ×2.2 slips; an on-screen calculator is available. Answers are computed in `content/dc.js` from the same numbers shown in each stem, all 17 problems from the course IV handout are included (wording fixed where a pump was set in gtt/min), and every item was independently blind-solved. The dosage items also appear in the regular question bank and comprehensive exams.
- **Vocab** (`#/vocab`, under Progress in the sidebar): practice every lesson's key terms for one module, one lesson, or all modules. Modes: quiz (meaning → term or term → meaning, distractors from the same lesson), flip cards, and a searchable word list. A term is mastered after two correct answers in a row; the Progress page shows vocab mastery per module.
- **New content highlight**: cards for new units and modules have a light green tint and a small **New** label, also shown in the sidebar. The `isNew` flag on a unit controls this.
- **Best-answer questions**: about 89% of single-answer questions are written so every choice is plausible and partly right, and the key is the *most* right. Each wrong choice's rationale says what is reasonable about it and why it is not the best. These items carry `bestAnswer: true`; `npm test` requires at least 70% per module.
- Zoom control and light/dark theme. Progress is stored locally in the browser.

## Project layout

```
content/                 authored packs (window.NURSE_DATA.push({...}))
  mNN*.js                topics, flashcards, questions for a module
  guides-mNN*.js         full lessons (kind: "guide"), merged into topics by id
  *-unit6.js             Unit 6 packs
  *-pro.js               Professional Nursing Concepts packs
  *-u8-N.js              Unit 8 packs (one lesson per file: outline+cards, guides-, xq-)
  *-fn-N.js              Fundamentals packs (same one-lesson-per-file layout)
  *-cu-N.js              Course Units 1–5 packs (same layout; coverage tables in docs/coverage/unit<U>-<mod>-<N>.md)
  xq-vs-calc.js          Vital Signs numeric-entry items (temperature conversion, MAP)
  dc.js, guides-dc-*.js  Dosage Calculation: question generator (answers computed from stem numbers) and 9 lessons
  corrections/*.json     reviewed fixes to lessons and questions, applied on import (format: docs/audit-2026-12.md)
  maps/*.json            one concept map per lesson, named <module>__<lesson>.json (`layout`: hub, flow, cycle, compare, tree, pathway, ladder, decide; word limits in scripts/lib/corrections.mjs)
scripts/import-data.mjs  converts content/*.js → src/data/raw/*.json, applying corrections and maps (runs on build; --check validates only)
scripts/course-pack/     builds the private course file and links lessons and questions to its pages
src/data/course/links.json  file titles and page numbers only (no course text)
src/lib/course.ts        finds and highlights the course page behind a lesson part or question
src/store/coursePack.ts  keeps the student's own course file in the browser (IndexedDB)
src/data/index.ts        loads packs, module colours/icons, UNITS (course order), topic order for new lessons
src/data/types.ts        Question / Topic / Flashcard types
src/data/data.test.ts    content-integrity tests (every question validated)
src/pages/               Home, Learn (units, modules, topics), Practice, Exam, Session, Results (mistake review, retake), Bank, Flashcards, Progress
src/lib/guideMatch.ts    finds the lesson part and lines that teach a question (question fields guide and hl override it)
src/lib/retake.ts        picks retake questions from missed topics
src/components/          Layout (sidebar grouped by unit), UnitOverview, TopicArticle, question views
docs/                    source maps (course-units 1–5, unit-6, unit-7, unit-8, professional, fundamentals), coverage tables, content and UX review logs
```

Source decks and PDFs live in the sibling `../source/` folder. They are not published.

## Course files

The original slides and readings belong to the course and its publisher, so they stay out of this public repository. The site only knows their titles and page numbers.

1. Build one private file from the course folder (macOS; scanned pages are read on this computer): `python3 scripts/course-pack/build.py ../source ../course-pack`
2. On the site, open **Course files** and add `rounds-course-files.rounds`. It is kept in that browser and never uploaded. Repeat on each device (AirDrop works for a phone).
3. After changing lessons, questions or source files, refresh the links: `node scripts/course-pack/link.mjs ../course-pack`

## Develop

```bash
npm install
npm run dev       # local dev server
npm run content   # regenerate src/data/raw from content/
npm test          # scoring + content-integrity tests
npm run build     # content → typecheck → production build in dist/
```

## Adding new material

1. Put the source file in `../source/`.
2. Write `content/mNN-<tag>.js` (topics, flashcards, questions) and `content/guides-mNN-<tag>.js` (lessons). Follow `src/data/types.ts` and use an existing pack as a model.
3. Register the module's colour and icon in `META` and add it to a unit in `UNITS` (`src/data/index.ts`). Set `isNew: true` on the unit to highlight it, and remove the flag when it is no longer new.
4. Add tests to `src/data/data.test.ts` if the unit has its own rules.
5. Add `content/maps/<module>__<lesson>.json` for each new lesson. `npm test` fails if a lesson has no map or a question has no study-guide part.
6. Run `npm run content && npm test && npm run build`.

### Content standards

**Lessons** must pass `node scripts/validate-guides.mjs content/guides-*.js`:
- 1,800–3,600 words (Professional, Unit 7, Unit 8, Fundamentals and Course Unit lessons allow up to 5,200).
- One key idea per section.
- Paragraphs of 85 words or fewer.
- No inline "(1)…(2)…" lists.
- Average sentence length of 19 words or fewer, and a reading grade of 10.5 or lower.
- Required sections are present.

`npm test` enforces key ideas and the required sections. New question files must pass `node scripts/validate-questions.mjs content/<file>.js`. It checks format, rationales, the answer-position balance, length cues, and near-duplicates against the whole bank.


- **Questions** use only `mcq` (4 options, `priority: true` for "first/priority" stems) and `sata` (5–6 options). `calc` (numeric entry) is used only by Dosage Calculation and Vital Signs. Each needs:
  - option rationales starting "Correct." or "Incorrect."
  - a teaching rationale and a takeaway
  - content and strategy hints
  - a CJMM step, focus, difficulty, client-need category, and `ref`
  - `alsoTests` (an array, which may be empty)
- Stems are clinical scenarios at application/analysis level: best response, first action, delegation, "needs further teaching", and look-alike concepts.
- Correct-answer positions are balanced, and the correct answer must not be the longest option by habit.
- **Professional Nursing, Unit 7, Unit 8, Fundamentals and Course Unit 1–5** topics need at least 12 questions, 8 flashcards, and 2,200 words. They must include the sections *How the NCLEX tests this…*, *Worked case…*, and *Course source & clinical clarification*. `npm test` enforces this.
- North Carolina specifics (NCBON, Nurse Aide I/II, G.S. 7B-301, 108A-102, 90-21.5, 90-21.14, MOST) appear in lessons. They appear in questions only when the answer is also correct by national NCLEX standards.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, then content, test, and build. It publishes `dist/` to GitHub Pages. Hash routing (`#/…`) keeps deep links working on static hosting.

## Disclaimer

Rounds is an independent study aid. It does not replace your textbook, instructors, or facility policy, and it is not affiliated with NCSBN, NCBON, or Pearson.
