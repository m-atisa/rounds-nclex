# Rounds — NCLEX-RN practice for concept-based nursing

Rounds is a static study site (study guides, flashcards, practice, and timed exams) for a concept-based nursing curriculum. It is written for a North Carolina RN student preparing for the NCLEX-RN. Its main focus is applying knowledge to questions, beyond recall.

**Live site:** https://m-atisa.github.io/rounds-nclex/

## What's on the site

The **25 modules** are grouped into five units, plus a **Dosage Calculation** skills unit. Grouping is defined in `UNITS` in `src/data/index.ts`.

| Unit | Modules | Route |
| --- | --- | --- |
| **Dosage Calculation** (skills) *(new)* | Conversions · Oral · Injections & insulin · Weight-based · IV pump · IV gravity · Infusion time · Dose-based drips · Weight-based drips | `#/learn/dosage`, practice at `#/dosage` |
| **Culture & Grief** (Unit 8) *(new, highlighted)* | 24 Culture and Diversity · 27 Grief and Loss (Exemplar 3.B End-of-Life Care) · 30 Spirituality · 31 Stress and Coping | `#/learn/unit-8` |
| **Ethics & Law** (Unit 7) | 42 Accountability (42.A Competence) · 44 Ethics (44.A Morality, 44.B Ethical Dilemmas, 44.C Patient Rights) · 49 Legal Issues (49.A Nurse Practice Acts, 49.B Advance Directives, 49.C HIPAA, 49.D Mandatory Reporting) | `#/learn/unit-7` |
| **Leadership & Quality** (Professional Nursing Concepts) | 37 Collaboration · 39 Managing Care · 43 Advocacy · 45 Evidence-Based Practice · 46 Healthcare Systems · 47 Health Policy · 50 Quality Improvement | `#/learn/professional` |
| **Health & Communication** (Unit 6) | 7 · 23 · 29 · 38 · 41 | `#/learn/unit-6` |
| **Physiology & Body Systems** (Physiological Concepts) | 5 Elimination · 6 Fluids & Electrolytes · 10 Inflammation · 15 Oxygenation · 16 Perfusion · 21 Tissue Integrity | `#/learn/core` |

Module 6 is Fluids & Electrolytes. **Unit 6** is a separate course grouping.

- **Learn**: 141 plain-language lessons. Each opens with **Key points** (a two-minute version), then explains the topic in plain words, with key terms and short numbered parts. Every part starts with a one-sentence **key idea**. Each lesson includes *Common traps*, *How the NCLEX tests this* (a sample question reasoned step by step), a *Worked case*, NCLEX tips, red flags, and self-checks. On wide screens a side rail tracks your place in the lesson.
- **Practice**: filter by unit, module, topic, nursing skill, NCSBN clinical-judgment step, format, and difficulty. Content and strategy hints are available, and every option has its own rationale.
- **Exam**: timed, with no hints, flag-and-review, and an optional confidence rating. The report breaks down performance and flags answers that were right but shaky.
- **Questions**: about 5,450 items in four formats (priority, single best answer, select all that apply, and fill-in calculation). The searchable bank opens with ⌘K. Every item cites its source (for example `Module 49 · Legal Issues · … · pp. 2759–2763`).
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
  dc.js, guides-dc-*.js  Dosage Calculation: question generator (answers computed from stem numbers) and 9 lessons
scripts/import-data.mjs  converts content/*.js → src/data/raw/*.json (runs on build)
src/data/index.ts        loads packs, module colours/icons, UNITS, NEW_MODULE_IDS
src/data/types.ts        Question / Topic / Flashcard types
src/data/data.test.ts    content-integrity tests (every question validated)
src/pages/               Home, Learn (units, modules, topics), Practice, Exam, Session, Results, Bank, Flashcards, Progress
src/components/          Layout (sidebar grouped by unit), UnitOverview, TopicArticle, question views
docs/                    source maps (unit-6, unit-7, unit-8, professional), coverage tables, content and UX review logs
```

Source decks and PDFs live in the sibling `../source/` folder. They are not published.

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
5. Run `npm run content && npm test && npm run build`.

### Content standards

**Lessons** must pass `node scripts/validate-guides.mjs content/guides-*.js`:
- 1,800–3,600 words.
- One key idea per section.
- Paragraphs of 85 words or fewer.
- No inline "(1)…(2)…" lists.
- Average sentence length of 19 words or fewer, and a reading grade of 10.5 or lower.
- Required sections are present.

`npm test` enforces key ideas and the required sections. New question files must pass `node scripts/validate-questions.mjs content/<file>.js`. It checks format, rationales, the answer-position balance, length cues, and near-duplicates against the whole bank.


- **Questions** use only `mcq` (4 options, `priority: true` for "first/priority" stems) and `sata` (5–6 options). Each needs:
  - option rationales starting "Correct." or "Incorrect."
  - a teaching rationale and a takeaway
  - content and strategy hints
  - a CJMM step, focus, difficulty, client-need category, and `ref`
  - `alsoTests` (an array, which may be empty)
- Stems are clinical scenarios at application/analysis level: best response, first action, delegation, "needs further teaching", and look-alike concepts.
- Correct-answer positions are balanced, and the correct answer must not be the longest option by habit.
- **Professional Nursing, Unit 7 and Unit 8** topics need at least 12 questions, 8 flashcards, and 2,200 words. They must include the sections *How the NCLEX tests this…*, *Worked case…*, and *Course source & clinical clarification*. `npm test` enforces this.
- North Carolina specifics (NCBON, Nurse Aide I/II, G.S. 7B-301, 108A-102, 90-21.5, 90-21.14, MOST) appear in lessons. They appear in questions only when the answer is also correct by national NCLEX standards.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, then content, test, and build. It publishes `dist/` to GitHub Pages. Hash routing (`#/…`) keeps deep links working on static hosting.

## Disclaimer

Rounds is an independent study aid. It does not replace your textbook, instructors, or facility policy, and it is not affiliated with NCSBN, NCBON, or Pearson.
