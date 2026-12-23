import type { ConceptMapData, ContentPack, Module, Question, Topic } from './types';
import type { IconName } from '../components/Icon';

const mapFiles = import.meta.glob<Record<string, ConceptMapData>>('./maps/maps.json', { eager: true, import: 'default' });
/** Concept maps by "moduleId:topicId". */
export const CONCEPT_MAPS: Record<string, ConceptMapData> = Object.assign({}, ...Object.values(mapFiles));

const packs = import.meta.glob<ContentPack>('./raw/*.json', { eager: true, import: 'default' });

const META: Record<string, { color: string; icon: IconName; fallbackTagline: string }> = {
  m5: { color: 'var(--brand)', icon: 'drop', fallbackTagline: 'What goes in must come out safely.' },
  m6: { color: 'var(--brand)', icon: 'beaker', fallbackTagline: 'Balance is everything.' },
  m10: { color: 'var(--brand)', icon: 'flame', fallbackTagline: 'The body’s first responder.' },
  m15: { color: 'var(--brand)', icon: 'lungs', fallbackTagline: 'Every cell, every breath.' },
  m16: { color: 'var(--brand)', icon: 'heart', fallbackTagline: 'Flow is life.' },
  m21: { color: 'var(--brand)', icon: 'layers', fallbackTagline: 'The barrier that protects everything.' },
  m7: { color: 'var(--brand)', icon: 'heart', fallbackTagline: 'Build wellness around the person’s life.' },
  m23: { color: 'var(--brand)', icon: 'layers', fallbackTagline: 'Notice the change. Protect the person.' },
  m29: { color: 'var(--brand)', icon: 'heart', fallbackTagline: 'Support identity, dignity, and independence.' },
  m38: { color: 'var(--brand)', icon: 'layers', fallbackTagline: 'Listen clearly. Record accurately. Report safely.' },
  m41: { color: 'var(--brand)', icon: 'layers', fallbackTagline: 'Learning shows up in what the person can do.' },
  // Professional Nursing Concepts (new)
  m37: { color: 'var(--brand)', icon: 'layers', fallbackTagline: 'Better care is a team sport.' },
  m39: { color: 'var(--brand)', icon: 'clipboard', fallbackTagline: 'Right care, right person, right cost.' },
  m42: { color: 'var(--brand)', icon: 'check', fallbackTagline: 'Own your practice.' },
  m43: { color: 'var(--brand)', icon: 'flag', fallbackTagline: 'Speak up for the person in the bed.' },
  m44: { color: 'var(--brand)', icon: 'compass', fallbackTagline: 'Do the right thing for the right reason.' },
  m45: { color: 'var(--brand)', icon: 'bulb', fallbackTagline: 'Evidence + expertise + patient values.' },
  m46: { color: 'var(--brand)', icon: 'home', fallbackTagline: 'Know the system your patient moves through.' },
  m47: { color: 'var(--brand)', icon: 'book', fallbackTagline: 'Policy shapes every bedside.' },
  m49: { color: 'var(--brand)', icon: 'alert', fallbackTagline: 'Know the law that protects your patient and your license.' },
  m50: { color: 'var(--brand)', icon: 'chart', fallbackTagline: 'Measure, improve, repeat.' },
  // Unit 8 (new)
  m24: { color: 'var(--brand)', icon: 'compass', fallbackTagline: 'See the person, not the stereotype.' },
  m27: { color: 'var(--brand)', icon: 'heart', fallbackTagline: 'Be present. Name the loss. Support the grief.' },
  m30: { color: 'var(--brand)', icon: 'sparkle', fallbackTagline: 'Care for body, mind, and spirit.' },
  m31: { color: 'var(--brand)', icon: 'pulse', fallbackTagline: 'Spot the stress, support the coping.' },
  // Fundamentals (new)
  m3: { color: 'var(--brand)', icon: 'heart', fallbackTagline: 'Ease the body, calm the mind, honor the person.' },
  m9: { color: 'var(--brand)', icon: 'drop', fallbackTagline: 'Break the chain. Spot sepsis early.' },
  m13: { color: 'var(--brand)', icon: 'bolt', fallbackTagline: 'Keep them moving, keep them safe.' },
  m20: { color: 'var(--brand)', icon: 'flame', fallbackTagline: 'Read the temperature, treat the cause.' },
  m36: { color: 'var(--brand)', icon: 'bulb', fallbackTagline: 'Notice, interpret, respond, reflect.' },
  m51: { color: 'var(--brand)', icon: 'flag', fallbackTagline: 'Prevent harm before it happens.' },
  m18: { color: 'var(--brand)', icon: 'compass', fallbackTagline: 'Notice what the senses miss.' },
  // Skills (not a course module)
  vs: { color: 'var(--brand)', icon: 'pulse', fallbackTagline: 'Measure right, read the trend, act on the change.' },
  dc: { color: 'var(--brand)', icon: 'beaker', fallbackTagline: 'Set it up, cancel the units, check that it makes sense.' },
};

const byId: Record<string, Module> = {};
/** Topics added from the course-unit packs (content/*-cu-N.js); listed after a module's existing lessons unless TOPIC_ORDER says otherwise. */
const addedTopicIds = new Set<string>();
/** `moduleId:topicId` for lessons written from the course Unit 1–5 materials. */
export const COURSE_UNIT_TOPICS: ReadonlySet<string> = addedTopicIds;
const guideTopics: Record<string, Topic[]> = {};

for (const path of Object.keys(packs).sort()) {
  const p = packs[path];
  const meta = META[p.moduleId] ?? { color: 'var(--brand)', icon: 'layers', fallbackTagline: '' };
  const m = (byId[p.moduleId] ??= {
    id: p.moduleId,
    number: p.moduleNumber,
    title: p.moduleTitle,
    tagline: '',
    overview: '',
    color: meta.color,
    icon: meta.icon,
    topics: [],
    flashcards: [],
    questions: [],
  });
  if (p.tagline) m.tagline = p.tagline;
  if (p.overview) m.overview = p.overview;
  if (p.kind === 'guide') {
    (guideTopics[p.moduleId] ??= []).push(...(p.topics ?? []));
    continue;
  }
  m.topics.push(...(p.topics ?? []));
  if (/-cu-\d+\.json$/.test(path)) (p.topics ?? []).forEach((t) => addedTopicIds.add(`${p.moduleId}:${t.id}`));
  (p.flashcards ?? []).forEach((c, i) =>
    m.flashcards.push({ ...c, moduleId: m.id, key: `${path.split('/').pop()}:${i}` }),
  );
  for (const q of p.questions ?? []) m.questions.push({ ...q, moduleId: m.id } as Question);
  if (!m.tagline) m.tagline = meta.fallbackTagline;
}

// Full lessons replace the shorter topic outlines while keeping the original topic order.
for (const [mid, topics] of Object.entries(guideTopics)) {
  const m = byId[mid];
  if (!m) continue;
  for (const t of topics) {
    const i = m.topics.findIndex((x) => x.id === t.id);
    if (i >= 0) m.topics[i] = { ...m.topics[i], ...t };
    else m.topics.push(t);
  }
}

/** Teaching order where new lessons belong between existing ones. */
const TOPIC_ORDER: Record<string, string[]> = {
  m51: ['safety-foundations', 'safety-systems', 'injury-prevention-children', 'injury-prevention-adults-home', 'nurse-safety', 'med-safety-basics', 'med-safety-admin'],
};
for (const m of Object.values(byId)) {
  const order = TOPIC_ORDER[m.id] ?? [];
  const rank = (t: Topic, i: number) => {
    const k = order.indexOf(t.id);
    if (k >= 0) return k;
    return (addedTopicIds.has(`${m.id}:${t.id}`) ? 2000 : 1000) + i;
  };
  const ranked = m.topics.map((t, i) => ({ t, r: rank(t, i) }));
  ranked.sort((a, b) => a.r - b.r);
  m.topics = ranked.map((x) => x.t);
}
/** New lessons that belong right after an existing one (listed in teaching order). */
const INSERT_AFTER: Record<string, [after: string, ids: string[]]> = {
  m15: ['respiratory-medications', ['resp-drug-classes-biologics']],
  m16: ['promotion-interventions', ['cv-bp-medications', 'cv-heart-rhythm-medications', 'cv-clot-lipid-medications']],
};
for (const [mid, [after, ids]] of Object.entries(INSERT_AFTER)) {
  const m = byId[mid];
  if (!m) continue;
  const moving = ids.map((id) => m.topics.find((t) => t.id === id)).filter((t): t is Topic => !!t);
  const rest = m.topics.filter((t) => !ids.includes(t.id));
  const at = rest.findIndex((t) => t.id === after);
  if (at < 0) continue;
  rest.splice(at + 1, 0, ...moving);
  m.topics = rest;
}

/** Approximate reading time for a topic, in minutes. */
export function readingMinutes(t: Topic) {
  const parts: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === 'string') parts.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => k !== 'id' && walk(x));
  };
  walk(t);
  const words = parts.join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const MODULES: Module[] = Object.values(byId).sort((a, b) => a.number - b.number);
export const UNIT_6 = {
  number: 6,
  title: 'Health, Wellness, Illness, Communication, Teaching & Learning',
  overview: 'Build wellness with the whole person in mind. Connect cognition and self-concept with therapeutic communication, accurate documentation, safe reporting, and teaching that leads to learning.',
  moduleIds: ['m7', 'm23', 'm29', 'm38', 'm41'],
};
export const UNIT_6_MODULES = UNIT_6.moduleIds.map((id) => byId[id]);

export interface Unit {
  /** Route slug: /learn/<slug> */
  slug: string;
  label: string;
  title: string;
  eyebrow: string;
  overview: string;
  color: string;
  moduleIds: string[];
  /** Newly added content gets a subtle highlight across the site. */
  isNew?: boolean;
}

const ALL_UNITS: Unit[] = [
  {
    slug: 'unit-1',
    label: 'Vital Signs & Decisions',
    title: 'Vital Signs & Clinical Decision Making',
    eyebrow: 'Unit 1 · Vital Signs & Module 36',
    overview:
      'Measuring and interpreting vital signs across the lifespan, temperature conversion, and the thinking behind safe care: critical thinking, the nursing process, care planning, prioritizing, and clinical judgment. Taught from your Unit 1 slides and study guide.',
    color: 'var(--brand)',
    moduleIds: ['vs', 'm36'],
    isNew: true,
  },
  {
    slug: 'unit-2',
    label: 'Infection & Safety',
    title: 'Infection & Safety',
    eyebrow: 'Unit 2 · Modules 9 & 51',
    overview:
      'The chain of infection, asepsis and PPE, antibiotics, the infection exemplars from cellulitis to UTI, and safety: injury prevention, client and nurse safety, and medication safety. Taught from your Unit 2 slides, readings and study guides, with current standards where the course is out of date.',
    color: 'var(--brand)',
    moduleIds: ['m9', 'm51'],
    isNew: true,
  },
  {
    slug: 'unit-3',
    label: 'Comfort, Mobility & Senses',
    title: 'Thermoregulation, Sensory Perception, Mobility & Comfort',
    eyebrow: 'Unit 3 · Modules 3, 13, 18 & 20',
    overview:
      'Body temperature and its alterations, sensory perception (vision, hearing and the cranial nerves), mobility and immobility, and comfort and pain: the everyday bedside concepts behind many NCLEX priority questions. Taught from your Unit 3 slides, worksheets and study guides.',
    color: 'var(--brand)',
    moduleIds: ['m20', 'm18', 'm13', 'm3'],
    isNew: true,
  },
  {
    slug: 'unit-4',
    label: 'Oxygenation & Perfusion',
    title: 'Oxygenation, Perfusion, Inflammation & Tissue Integrity',
    eyebrow: 'Unit 4 · Modules 10, 15, 16 & 21',
    overview:
      'Breathing and gas exchange, the heart and circulation, respiratory and cardiovascular medications, inflammation, and skin and wound care: the physiology behind airway-breathing-circulation priorities.',
    color: 'var(--brand)',
    moduleIds: ['m15', 'm16', 'm10', 'm21'],
    isNew: true,
  },
  {
    slug: 'unit-5',
    label: 'Fluids & Elimination',
    title: 'Fluid & Electrolytes, Elimination',
    eyebrow: 'Unit 5 · Modules 5 & 6',
    overview:
      'Fluid balance, IV solutions, electrolytes and their imbalances, and urinary and bowel elimination: intake and output, labs, catheters, and the priorities when balance is lost.',
    color: 'var(--brand)',
    moduleIds: ['m6', 'm5'],
    isNew: true,
  },
  {
    slug: 'unit-6',
    label: 'Health & Communication',
    title: 'Health & Communication',
    eyebrow: 'Unit 6 · Modules 7, 23, 29, 38 & 41',
    overview: UNIT_6.overview,
    color: 'var(--brand)',
    moduleIds: UNIT_6.moduleIds,
  },
  {
    slug: 'unit-7',
    label: 'Ethics & Law',
    title: 'Ethics & Law',
    eyebrow: 'Unit 7 · Modules 42, 44 & 49',
    overview:
      'Accountability and competence, ethics and morality, ethical dilemmas and patient rights, and the law: torts and malpractice, nurse practice acts and licensure, advance directives, HIPAA privacy, and mandatory reporting. Taught from your Unit 7 slides and handouts, with North Carolina practice notes.',
    color: 'var(--brand)',
    moduleIds: ['m42', 'm44', 'm49'],
  },
  {
    slug: 'unit-8',
    label: 'Culture & Grief',
    title: 'Culture & Grief',
    eyebrow: 'Unit 8 · Modules 24, 27, 30 & 31',
    overview:
      'Culture and diversity, spirituality and religious practices, grief and loss across the lifespan, end-of-life care, and stress and coping: how to give care that fits the person, support grieving and stressed clients and families, and keep the dying comfortable. Taught from your Unit 8 slides and study guides, with North Carolina practice notes.',
    color: 'var(--brand)',
    moduleIds: ['m24', 'm27', 'm30', 'm31'],
  },
  {
    slug: 'professional',
    label: 'Leadership & Quality',
    title: 'Leadership & Quality',
    eyebrow: 'Professional Nursing · Modules 37, 39, 43, 45–47 & 50',
    overview:
      'Collaboration, managing care, advocacy, evidence-based practice, healthcare systems, health policy, and quality improvement: the judgment behind delegation, prioritization, advocacy, and safe systems, with North Carolina practice notes.',
    color: 'var(--brand)',
    moduleIds: ['m37', 'm39', 'm43', 'm45', 'm46', 'm47', 'm50'],
  },
  {
    slug: 'dosage',
    label: 'Dosage Calculation',
    title: 'Dosage Calculation',
    eyebrow: 'Clinical math · Oral, injectable, weight-based & IV',
    overview:
      'The math nurses do at the bedside, practiced the way the NCLEX asks it: type the number. Conversions, tablets and liquids, injections and insulin, weight-based and pediatric doses, IV pump and gravity rates, infusion and completion times, and dose- and weight-based IV drips. Built on your course IV practice handout, with a worked solution after every answer.',
    color: 'var(--brand)',
    moduleIds: ['dc'],
  },
];
/** Old unit links that were renamed when the site moved to the course's Unit 1–8 layout. */
export const UNIT_ALIASES: Record<string, string> = { core: 'unit-4' };
/** Units with at least one loaded module, in course order. */
export const UNITS: Unit[] = ALL_UNITS.map((u) => ({ ...u, moduleIds: u.moduleIds.filter((id) => byId[id]) })).filter((u) => u.moduleIds.length);
export const UNIT_BY_SLUG: Record<string, Unit> = Object.fromEntries(UNITS.map((u) => [u.slug, u]));
export const unitModules = (u: Unit) => u.moduleIds.map((id) => byId[id]);
export const unitOf = (moduleId: string) => UNITS.find((u) => u.moduleIds.includes(moduleId));
export const NEW_MODULE_IDS = new Set(UNITS.filter((u) => u.isNew).flatMap((u) => u.moduleIds));
export const isNewModule = (moduleId: string) => NEW_MODULE_IDS.has(moduleId);
/** Modules not assigned to any unit (shown last). */
export const UNGROUPED_MODULES = Object.values(byId).filter((m) => !unitOf(m.id)).sort((a, b) => a.number - b.number);
export const MODULE_BY_ID = byId;
export const QUESTIONS: Question[] = MODULES.flatMap((m) => m.questions);
/** Course practice tests copied as written (src/data/final/*.json). Kept out of the question bank, but tracked in progress. */
export interface CourseTest {
  id: string;
  title: string;
  questions: Question[];
}
const testPacks = import.meta.glob<CourseTest>('./final/*.json', { eager: true, import: 'default' });
export const FINAL_TEST: CourseTest | undefined = Object.values(testPacks)[0];
export const FINAL_QUESTIONS: Question[] = FINAL_TEST?.questions ?? [];
const FINAL_IDS = new Set(FINAL_QUESTIONS.map((q) => q.id));
export const isFinalTestQuestion = (id: string) => FINAL_IDS.has(id);
/** Every question whose attempts count toward progress: the bank plus the course practice test. */
export const TRACKED_QUESTIONS: Question[] = [...QUESTIONS, ...FINAL_QUESTIONS];
export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(TRACKED_QUESTIONS.map((q) => [q.id, q]));
export const FLASHCARDS = MODULES.flatMap((m) => m.flashcards);

export function getTopic(moduleId: string, topicId: string): Topic | undefined {
  return byId[moduleId]?.topics.find((t) => t.id === topicId);
}

/** "Module 27", or a skills label for sets that are not numbered course modules (number 0). */
export function modTag(m?: { number: number; id?: string }) {
  if (!m) return '';
  if (m.number) return `Module ${m.number}`;
  return m.id === 'vs' ? 'Clinical skills' : 'Clinical math';
}

/** Topic ids of the Dosage Calculation skill sets, in display order. */
export const DOSAGE_MODULE_ID = 'dc';

export function topicKey(moduleId: string, topicId: string) {
  return `${moduleId}:${topicId}`;
}

/** Short human label for a question's topic, e.g. "Anaphylaxis". */
export function topicTitle(q: Question) {
  return getTopic(q.moduleId, q.topic)?.title ?? q.topic;
}
