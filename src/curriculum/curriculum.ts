import { A1_MODULES } from './a1Modules'
import { A2_MODULES } from './a2Modules'
import { B1_MODULES } from './b1Modules'
import type { CefrLevel, CurriculumModule, GrammarSrsCard, MicroLesson } from './types'

/**
 * Complete A1 -> A2 -> B1 German Curriculum (~3–4 months at 1 hour/day):
 *  - A1: ~0.5 Month  (Weeks 1–2)
 *  - A2: ~0.5–1 Month (Weeks 3–6)
 *  - B1: ~1.5 Months (Weeks 7–14)
 */
export const CURRICULUM_MODULES: CurriculumModule[] = [
  ...A1_MODULES,
  ...A2_MODULES,
  ...B1_MODULES,
]

/** Flattened list of every bite-sized micro-lesson in CEFR progression order. */
export const ALL_LESSONS: MicroLesson[] = CURRICULUM_MODULES.flatMap((m) => m.lessons)

/**
 * All grammar & spoken-pattern SRS cards extracted from the A1–B1 curriculum.
 * Enrolled automatically into SM-2 spaced repetition as lessons are completed.
 */
export const ALL_GRAMMAR_SRS_CARDS: GrammarSrsCard[] = ALL_LESSONS.flatMap((lesson) =>
  (lesson.srsCards ?? []).map((card, idx) => ({
    id: `gram-${lesson.id}-${idx + 1}`,
    level: lesson.level,
    lessonId: lesson.id,
    topic: lesson.title,
    german: card.german,
    english: card.english,
    ruleNote: card.ruleNote,
  })),
)

export function getLessonById(id: string): MicroLesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id)
}

export function getModuleForLesson(lessonId: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.lessons.some((l) => l.id === lessonId))
}

export function getGrammarCardsForLesson(lessonId: string): GrammarSrsCard[] {
  return ALL_GRAMMAR_SRS_CARDS.filter((c) => c.lessonId === lessonId)
}

/** Phase roadmap metadata matching the learner's 3–4 month A1 -> B1 timeline. */
export const ROADMAP_PHASES: Array<{
  level: CefrLevel
  label: string
  duration: string
  weeks: string
  focus: string
}> = [
  {
    level: 'A1',
    label: 'A1 Complete',
    duration: '0.5 Month',
    weeks: 'Weeks 1–2',
    focus: 'Sounds, Present Verbs, der/die/das, Accusative, V2 Order, Modals & Separable Verbs',
  },
  {
    level: 'A2',
    label: 'A2 Complete',
    duration: '0.5–1 Month',
    weeks: 'Weeks 3–6',
    focus: 'Dative, Two-Way Prepositions, Perfekt & Präteritum, weil/dass/wenn/ob, Reflexives & Adjectives',
  },
  {
    level: 'B1',
    label: 'B1 Complete',
    duration: '1.5 Months',
    weeks: 'Weeks 7–14',
    focus: 'Genitive, Relative Clauses, Passive Voice, Konjunktiv II, um…zu, Plusquamperfekt & B1 Fluency',
  },
]
