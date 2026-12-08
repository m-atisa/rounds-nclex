import { DOSAGE_MODULE_ID } from '../data';

/** Lesson page for a topic. */
export const lessonHref = (moduleId: string, topicId: string) => `/learn/${moduleId}/${topicId}`;

/** Practice builder pre-filtered to one topic (dosage topics open the dosage builder). */
export function topicPracticeHref(moduleId: string, topicId: string) {
  if (moduleId === DOSAGE_MODULE_ID) return `/dosage?c=${encodeURIComponent(topicId)}`;
  const p = new URLSearchParams({ modules: moduleId, topics: `${moduleId}:${topicId}` });
  return `/practice?${p.toString()}`;
}
