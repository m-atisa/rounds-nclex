# Unit 4 · Module 15 Oxygenation · Course Unit Lesson 1: Respiratory Drug Classes: LAMAs, Mast Cells & Biologics

**Summary**
- Topic id: `resp-drug-classes-biologics` (Module 15, Oxygenation).
- Sources: Unit 4 respiratory medications study sheet ("Breathe Easy: Respiratory Meds at a Glance", the full 8-class grid and the rescue/control/special-watch footer); Module 15 Oxygenation slides 23–24 (collaborative therapies: bronchodilators, LABA plus ICS, anticholinergics, xanthines, immunotherapy, adherence and cost) and slides 21 and 25 (M.L. case parts 2 and 3: Flovent changed to Advair; albuterol and acetylcysteine nebulizer treatments).
- Files: `content/m15-cu-1.js` (22 flashcards), `content/guides-m15-cu-1.js` (14 sections, about 5,060 words, grade 6.4), `content/xq-m15-cu-1.js` (42 questions: 13 SATA, 15 priority MCQ, 14 single-answer MCQ; 29 of 29 MCQs are best-answer items).
- SATA correct-count spread: 2 correct ×3 (040, 041, 042), 3 correct ×4 (011, 017, 020, 024), 4 correct ×4 (002, 005, 014, 035), 5 correct ×2 (026, 031). Five-option items: 011, 017, 042.
- Validators: `validate-guides.mjs` OK; `validate-questions.mjs` OK.
- Flashcards are numbered FC1–FC22 in file order. Questions are listed by id suffix (001 = m15-rdc-001).
- Content already taught in the existing Respiratory Medications lesson (albuterol, salmeterol, ipratropium details, theophylline toxicity order, acetylcysteine, allergy-shot reactions, MDI steps) is referenced, not re-taught.

| Source item (file, slide / row) | Lesson section | Questions / flashcards | Status |
|---|---|---|---|
| Study sheet title and column layout (class → examples → action → watch-outs → memory tip) | The eight-class map | 005, 040; FC1 | Covered |
| SABA row: albuterol, levalbuterol, metaproterenol, terbutaline | The eight-class map; Beta2 agonists beyond albuterol | 005, 007, 008, 040; FC1 | Covered; Clarified (terbutaline is tablet/injection only in the US with a boxed warning for preterm labor; metaproterenol rarely available) |
| SABA action "quick relief (lasts ~6 hrs)" | Beta2 agonists beyond albuterol; Course source | 008 | Clarified (4–6 hours) |
| SABA watch-outs: tachycardia, tremors | Beta2 agonists beyond albuterol | 008 | Covered |
| SABA memory tip "‘-erol’ = short-acting rescue inhaler" | Common traps; Course source | 005; FC2 | Clarified (wrong: -terol marks all beta2 agonists; salmeterol, formoterol, arformoterol are long-acting) |
| LABA row: formoterol, salmeterol, arformoterol, indacaterol, olodaterol | Beta2 agonists beyond albuterol | 005, 006, 040; FC2, FC3 | Covered; Added for the NCLEX (arformoterol, indacaterol, olodaterol COPD-only; vilanterol in combinations) |
| LABA action "~12 hrs, not for acute attacks"; watch-outs "not for acute relief, monitor cardiac" | Beta2 agonists beyond albuterol; Common traps | 006, 013, 040; FC3, FC11 | Clarified (indacaterol/olodaterol/vilanterol ~24 h; formoterol in ICS-formoterol can be a prescribed reliever; salmeterol never) |
| LABA safety: never alone in asthma | Beta2 agonists beyond albuterol | 006; FC3 | Added for the NCLEX |
| SAMA row: ipratropium; action; watch-outs (dry mouth, blurred vision, agitation); "-tropium dries you up" | The eight-class map; Anticholinergics: one short, five long; Course source | 026, 030; FC4 | Covered (detail in Respiratory Medications lesson); Clarified (tiotropium is also -tropium but long-acting) |
| LAMA row: tiotropium, umeclidinium, aclidinium, glycopyrrolate, revefenacin; 12–24 h | Anticholinergics: one short, five long (device/frequency table) | 002, 003, 004, 005, 028, 029, 037; FC4 | Covered |
| LAMA watch-outs "chest pain, irregular heartbeat" | LAMA cautions: dry, blocked, and blurry; Course source | 001, 002, 003, 026, 029, 037; FC5, FC6, FC7 | Clarified (key effects are anticholinergic: dry mouth, urinary retention/BPH, narrow-angle glaucoma, keep powder/mist out of eyes) |
| LAMA memory tip "‘-nium’ = long-acting anticholinergic" | Common traps; Course source | 005; FC4 | Clarified (misses tiotropium, glycopyrrolate, revefenacin; ipratropium is -ium and short-acting) |
| Methylxanthines row: theophylline, aminophylline; action (smooth muscle, diaphragm, removes trapped air in COPD) | Methylxanthines: theophylline by mouth, aminophylline by IV | 009, 038; FC8 | Covered; Added for the NCLEX (aminophylline = IV theophylline; slow infusion, monitoring) |
| Methylxanthine watch-outs: toxicity, serum levels; "Theo = too much = toxic" | Methylxanthines | 009, 010, 011; FC9, FC10 | Covered; Clarified (many references target 5–15 mcg/mL vs traditional 10–20) |
| Corticosteroids row: beclomethasone, budesonide, fluticasone, mometasone, prednisolone | Inhaled steroids and combination inhalers | 012, 027, 035; FC15 | Covered; Clarified (prednisolone is systemic, not inhaled) |
| Corticosteroid watch-outs: rinse mouth (thrush), monitor glucose | Inhaled steroids and combination inhalers | 027, 035 | Covered; Clarified (glucose risk mainly systemic) |
| Corticosteroid memory tip "-sone / -sonide" | Inhaled steroids and combination inhalers | 035 | Covered |
| Combination inhalers (ICS-LABA, LAMA-LABA, triple, ICS-SABA) | Inhaled steroids and combination inhalers | 012, 028, 035; FC15 | Added for the NCLEX |
| Mast cell stabilizer row: cromolyn; action; "by inhalation; exercise-induced asthma"; "chrome shield" | Cromolyn: a shield for the mast cell | 017, 040; FC16, FC17 | Covered; Clarified (US cromolyn MDI discontinued; nebulizer only; prevention only) |
| Monoclonal antibodies row: omalizumab, mepolizumab, benralizumab, dupilumab, reslizumab | Asthma biologics: one injection, one immune target | 018, 019, 020, 021, 031, 032, 041; FC18–FC21 | Covered |
| Monoclonal action "blocks interleukins" | Asthma biologics; Common traps; Course source | 020, 033; FC18, FC19 | Clarified (omalizumab anti-IgE; mepolizumab/reslizumab anti-IL-5; benralizumab anti-IL-5R; dupilumab anti-IL-4Rα) |
| Tezepelumab (missing from the sheet) | Asthma biologics | 020, 033; FC19 | Added for the NCLEX |
| Monoclonal watch-outs: injection (SC; IV for reslizumab); "-mab" | Asthma biologics; Worked case | 018, 020, 031, 041; FC20, FC21 | Covered; Added for the NCLEX (anaphylaxis observation, boxed warnings, no abrupt steroid stop) |
| Footer: Rescue/quick relief (SABA, SAMA) | The eight-class map; Common traps | 005, 030, 040; FC1 | Covered; Clarified (ipratropium is slower; ICS-formoterol is a reliever under GINA/SMART) |
| Footer: Control/maintenance (LABA, LAMA, corticosteroids, mast cell stabilizers) | The eight-class map | 004, 005, 040 | Covered |
| Footer: Special watch (methylxanthine levels; monoclonal injections) | The eight-class map; Methylxanthines; Asthma biologics | 009, 010, 031, 041 | Covered |
| Slide 23: collaborative therapies need an order; bronchodilators; SABA | The eight-class map; Beta2 agonists | 005, 030 | Covered |
| Slide 23: corticosteroids reduce inflammation; LABA + ICS for chronic problems | Inhaled steroids and combination inhalers; Stepwise care | 006, 013, 016 | Covered |
| Slide 23: anticholinergics as alternative when beta-agonists not tolerated; ipratropium most prescribed | Anticholinergics; Course source | 015, 030 | Clarified (LAMAs are first-line COPD controllers per GOLD) |
| Slide 23: xanthines treat asthma, chronic bronchitis, emphysema; raise HR and renal blood flow; theophylline | Methylxanthines | 009, 010, 011 | Covered (toxicity detail also in Respiratory Medications lesson) |
| Slide 24: immunotherapy (allergy shots) | Asthma biologics (biologics vs allergy shots); key term | — | Covered (allergy-shot reaction care taught in Respiratory Medications lesson) |
| Slide 24: adherence critical; cost, multiple meds, copays; manufacturer programs | Asthma biologics (cost bullet); key term Adherence | 036 | Covered |
| Slide 21: M.L. prescribed Advair to replace Flovent; uses rescue inhaler at night | Inhaled steroids and combination inhalers (M.L. example); Course source | 013; FC11 | Covered; Clarified (brand Flovent discontinued Jan 2024; generic fluticasone) |
| Slide 25: discharge nebulizer treatments with albuterol and acetylcysteine | Matching the device to the client | 022 | Covered (acetylcysteine detail in Respiratory Medications lesson) |
| Stepwise asthma care: GINA 2025 (no SABA-only; ICS-formoterol reliever, MART); NAEPP 2020 SMART and puff limits | Stepwise care today | 014, 016, 034, 040; FC12, FC13 | Added for the NCLEX |
| Stepwise COPD care: GOLD (LAMA + LABA first; ICS only with flare-ups and high eosinophils) | Stepwise care today | 015, 030, 042; FC14 | Added for the NCLEX |
| Device choice: MDI + spacer, DPI, soft-mist, nebulizer | Matching the device to the client | 022, 023, 024, 039; FC22 | Added for the NCLEX |
| Delegation of output monitoring to UAP | Worked case (Team step) | 025 | Added for the NCLEX |
| Worked case: COPD client on tiotropium with urinary retention; asthma client starting omalizumab | Worked case: a new LAMA and a first biologic | 001, 018, 025, 031, 037; FC5, FC20, FC21 | Added for the NCLEX |

**Not covered:** none. Slide 24 items outside the drug focus (incentive spirometry, oxygen administration, chest tube management) belong to the airway-clearance, oxygen-therapy, and pneumothorax-chest-tubes lessons.
