export const CJMM_STEPS = [
  'Recognize Cues',
  'Analyze Cues',
  'Prioritize Hypotheses',
  'Generate Solutions',
  'Take Action',
  'Evaluate Outcomes',
] as const;
export type Cjmm = (typeof CJMM_STEPS)[number];

export const FOCUS_AREAS = [
  'Prioritization',
  'Assessment Findings',
  'Nursing Interventions',
  'Client Teaching',
  'Pharmacology',
  'Delegation & Safety',
  'Lifespan & Diversity',
  'Pathophysiology',
] as const;
export type Focus = (typeof FOCUS_AREAS)[number];

export const QUESTION_TYPES = ['mcq', 'sata', 'order', 'matrix', 'dropdown', 'highlight', 'bowtie', 'calc'] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

export const TYPE_LABEL: Record<QuestionType, string> = {
  mcq: 'Multiple choice',
  sata: 'Select all that apply',
  order: 'Ordered response',
  matrix: 'Matrix / grid',
  dropdown: 'Drop-down cloze',
  highlight: 'Highlight',
  bowtie: 'Bowtie',
  calc: 'Calculation',
};

export const TYPE_SHORT: Record<QuestionType, string> = {
  mcq: 'MCQ',
  sata: 'SATA',
  order: 'Ordering',
  matrix: 'Matrix',
  dropdown: 'Cloze',
  highlight: 'Highlight',
  bowtie: 'Bowtie',
  calc: 'Calc',
};

/** The three formats students see: priority (single answer), single best answer, select all that apply. */
export const FORMATS = ['priority', 'single', 'sata', 'calc'] as const;
export type Format = (typeof FORMATS)[number];
export const FORMAT_LABEL: Record<Format, string> = {
  priority: 'Priority',
  single: 'Single best answer',
  sata: 'Select all that apply',
  calc: 'Calculation (fill in)',
};
export const FORMAT_SHORT: Record<Format, string> = { priority: 'Priority', single: 'Single answer', sata: 'SATA', calc: 'Calc' };
export const FORMAT_HELP: Record<Format, string> = {
  priority: 'What should the nurse do or address first?',
  single: 'One correct answer',
  sata: 'Choose every correct option',
  calc: 'Type the number, like the NCLEX',
};
export function formatOf(q: { type: string; priority?: boolean }): Format {
  if (q.type === 'sata') return 'sata';
  if (q.type === 'calc') return 'calc';
  return q.priority ? 'priority' : 'single';
}

export interface ExhibitTab {
  title: string;
  html?: string;
  table?: { headers: string[]; rows: string[][] };
}

interface QuestionBase {
  id: string;
  type: QuestionType;
  topic: string;
  ref: string;
  difficulty: 1 | 2 | 3;
  clientNeed: string;
  cjmm: Cjmm;
  focus: Focus;
  stem: string;
  rationale: string;
  takeaway?: string;
  hintContent?: string;
  hintStrategy?: string;
  /** NGN-style chart shown beside the question. */
  exhibit?: { tabs: ExhibitTab[] };
  /** Other topic ids (same module) this integrated item also requires. */
  alsoTests?: string[];
  /** Single-answer item whose distractors are all plausible and partly right; the key is the most right. */
  bestAnswer?: boolean;
  /** Keep the option order as written (questions copied from a course test). */
  fixedOrder?: boolean;
  /** Study-guide parts that teach this ("topicId|Heading"), when the automatic match isn't the right one. */
  guide?: string[];
  /** Exact lesson text to highlight for this question, when the automatic highlight isn't the right one. */
  hl?: string[];
  /** `hl` was reviewed against every correct answer, so no other parts are added automatically. */
  hlChecked?: boolean;
  /** Shown with the rationale when a course test's printed key needs a clinical clarification. */
  note?: string;
  /** Question number in the source test. */
  n?: number;
  /** Legacy (case studies removed). */
  caseId?: string;
  caseOrder?: number;
  /** Added at load time. */
  moduleId: string;
}

export interface ChoiceQuestion extends QuestionBase {
  type: 'mcq';
  /** Stem emphasizes priority ("first", "most important"). */
  priority?: boolean;
  options: string[];
  answer: number;
  optionRationales?: string[];
}
export interface SataQuestion extends QuestionBase {
  type: 'sata';
  options: string[];
  answer: number[];
  optionRationales?: string[];
}
export interface OrderQuestion extends QuestionBase {
  type: 'order';
  /** Stored in the correct order. */
  options: string[];
}
export interface MatrixQuestion extends QuestionBase {
  type: 'matrix';
  rows: string[];
  columns: string[];
  answer: number[];
  optionRationales?: string[];
}
export interface DropdownQuestion extends QuestionBase {
  type: 'dropdown';
  template: string;
  blanks: { options: string[]; answer: number }[];
}

export interface HighlightQuestion extends QuestionBase {
  type: 'highlight';
  /** Text where each {{segment}} is selectable. */
  passage: string;
  answer: number[];
  optionRationales?: string[];
}
export interface BowtiePart {
  options: string[];
}
export interface BowtieQuestion extends QuestionBase {
  type: 'bowtie';
  condition: BowtiePart & { answer: number };
  actions: BowtiePart & { answer: number[] };
  parameters: BowtiePart & { answer: number[] };
  optionRationales?: { condition?: string[]; actions?: string[]; parameters?: string[] };
}

/** Fill-in-the-blank calculation (NCLEX "calculation" item). */
export interface CalcQuestion extends QuestionBase {
  type: 'calc';
  /** Unit shown after the answer box, e.g. "mL/hr". */
  unit: string;
  /** Correct answer after the rounding the stem asks for (times: HHMM as a number, e.g. 730). */
  answer: number;
  /** Other answers also accepted (e.g. weight rounded first). */
  accept?: number[];
  /** Decimal places the stem asks for. */
  decimals: number;
  format?: 'number' | 'time';
  /** Worked solution, one step per item (HTML). */
  steps: string[];
}

export type Question =
  | CalcQuestion
  | ChoiceQuestion
  | SataQuestion
  | OrderQuestion
  | MatrixQuestion
  | DropdownQuestion
  | HighlightQuestion
  | BowtieQuestion;

export interface TableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface SelfCheck {
  q: string;
  a: string;
}

export interface TopicSection {
  heading?: string;
  /** One-sentence takeaway shown under the heading. */
  keyIdea?: string;
  /** Where this part comes from in the course materials, e.g. "Module 49 study guide, pp. 2814–2816; Legal Issues slides 4–5". */
  source?: string;
  body?: string;
  bullets?: string[];
  steps?: string[];
  table?: TableData;
  analogy?: string;
  example?: string;
  check?: SelfCheck;
}

export interface Topic {
  id: string;
  title: string;
  exemplar?: string | null;
  summary?: string;
  sections?: TopicSection[];
  table?: TableData;
  pearls?: string[];
  redFlags?: string[];
  objectives?: string[];
  bigPicture?: string;
  keyTerms?: { term: string; def: string }[];
  mnemonics?: { name: string; text: string }[];
  recap?: string[];
  checks?: SelfCheck[];
}

/** One nursing concept map per lesson (content/maps/<module>__<topic>.json). */
export interface MapBox {
  title: string;
  /** Colour group: concept, cause, sign, test, action, med, teach, danger. */
  kind: string;
  points: string[];
}
interface MapBase {
  center: string;
  note: string;
  /** The one priority rule to remember. */
  nclex: string;
  /** Memory hook: mnemonic, picture, or rule of thumb. */
  hook: string;
  /** "If you see … → do …" pairs. */
  cues: { see: string; do: string }[];
}
/** Each lesson uses the shape that matches how its idea works. */
export type ConceptMapData = MapBase &
  (
    | { layout: 'hub'; branches: (MapBox & { link: string })[]; links: { from: number; to: number; label: string }[] }
    | { layout: 'flow'; steps: (MapBox & { next?: string })[] }
    | { layout: 'cycle'; steps: (MapBox & { next: string })[] }
    | { layout: 'compare'; columns: { title: string; kind: string }[]; rows: { label: string; cells: string[] }[]; shared: string[]; tell: string }
    | { layout: 'tree'; groups: { title: string; kind: string; link: string; children: { title: string; points: string[] }[] }[] }
    | { layout: 'pathway'; causes: string[]; chain: string[]; early: string[]; late: string[]; actions: { do: string; why: string }[] }
    | { layout: 'ladder'; axis: string; levels: { title: string; signs: string[]; do: string }[] }
    | { layout: 'decide'; start: string; checks: { ask: string; yes: string; why: string }[]; otherwise: string }
  );

export interface Flashcard {
  front: string;
  back: string;
  topic?: string;
}

export interface ContentPack {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  /** "guide" packs replace study-guide topics (by id) defined in the question packs. */
  kind?: 'guide';
  tagline?: string;
  overview?: string;
  topics?: Topic[];
  flashcards?: Flashcard[];
  questions?: Omit<Question, 'moduleId'>[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  tagline: string;
  overview: string;
  color: string;
  icon: import('../components/Icon').IconName;
  topics: Topic[];
  flashcards: (Flashcard & { key: string; moduleId: string })[];
  questions: Question[];
}

/** Student response shape per type (indices always refer to the ORIGINAL option order). */
export type Response =
  | { type: 'mcq'; value: number | null }
  | { type: 'sata'; value: number[] }
  | { type: 'order'; value: number[]; touched: boolean }
  | { type: 'matrix'; value: (number | null)[] }
  | { type: 'dropdown'; value: (number | null)[] }
  | { type: 'highlight'; value: number[] }
  | { type: 'bowtie'; value: { condition: number | null; actions: number[]; parameters: number[] } }
  | { type: 'calc'; value: string };
