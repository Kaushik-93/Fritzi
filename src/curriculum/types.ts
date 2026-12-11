/**
 * Core curriculum types for DeutschSchritt's complete A1 -> A2 -> B1 roadmap
 * (3–4 months at ~1 hour/day split into bite-sized micro-lessons, daily speaking,
 * and SM-2 spaced repetition for both vocabulary and grammar).
 */

export type StepType = 'bit' | 'speak' | 'listen' | 'build' | 'mc'
export type CefrLevel = 'A1' | 'A2' | 'B1'

export interface BitExample {
  /** German phrase or sentence. */
  de: string
  /** Plain English meaning. */
  en: string
  /** Learner-friendly pronunciation guide. */
  phonetic: string
}

/** A 30-second micro-explanation card teaching one focused German grammar or speaking rule. */
export interface BitStep {
  type: 'bit'
  title: string
  /** Concise 1–3 sentence explanation of the rule. */
  explanation: string
  /** Short memorable rule-of-thumb or memory hack. */
  tip: string
  examples: BitExample[]
}

/** Active speaking drill using local Whisper Tiny + word-level feedback. */
export interface SpeakStep {
  type: 'speak'
  prompt: string
  german: string
  english: string
  phonetic: string
  coachTip?: string
}

/** Ear-training exercise: listen to German TTS and choose the right meaning. */
export interface ListenStep {
  type: 'listen'
  german: string
  phonetic: string
  options: string[]
  answer: string
  explanation: string
}

/** Word-order builder: arrange shuffled German tokens into a natural sentence. */
export interface BuildStep {
  type: 'build'
  prompt: string
  english: string
  tokens: string[]
  answer: string
  explanation: string
}

/** Quick recall multiple-choice with an immediate grammar explanation. */
export interface McStep {
  type: 'mc'
  prompt: string
  germanAudio?: string
  options: string[]
  answer: string
  explanation: string
}

export type LessonStep = BitStep | SpeakStep | ListenStep | BuildStep | McStep

/**
 * Grammar / spoken-pattern SRS card automatically enrolled into the learner's
 * SM-2 spaced repetition queue upon completing its parent lesson.
 */
export interface GrammarSrsCard {
  id: string
  level: CefrLevel
  lessonId: string
  topic: string
  /** German example sentence or pattern to recall/speak. */
  german: string
  /** English meaning + crisp grammar takeaway. */
  english: string
  /** One-line grammar rule reminder shown on reveal. */
  ruleNote: string
}

export interface MicroLesson {
  id: string
  moduleId: string
  level: CefrLevel
  title: string
  subtitle: string
  /** Estimated completion time in minutes (bite-sized 4–6 min). */
  minutes: number
  /** XP awarded upon completing the lesson. */
  xpReward: number
  steps: LessonStep[]
  /** Key grammar & spoken patterns enrolled into SM-2 spaced repetition on completion. */
  srsCards?: Array<{
    german: string
    english: string
    ruleNote: string
  }>
}

export interface CurriculumModule {
  id: string
  /** CEFR phase: A1 (Weeks 1–2), A2 (Weeks 3–6), B1 (Weeks 7–14). */
  level: CefrLevel
  /** Target week range label (e.g., "Week 1", "Week 7–8"). */
  weekLabel: string
  title: string
  goal: string
  lessons: MicroLesson[]
}

/** Thematic real-life categories for role-play speaking scenarios. */
export type ScenarioCategory =
  | 'Food & Dining'
  | 'Daily Life'
  | 'Travel & Transit'
  | 'Health & Bureaucracy'
  | 'Work & Social'

/** High-frequency vocabulary item taught inside a specific speaking scenario. */
export interface ScenarioVocabItem {
  /** Stable SM-2 card ID formatted as `scen-<missionId>-<1..5>`. */
  id: string
  german: string
  english: string
  phonetic: string
  example: string
}

/** Flattened scenario vocabulary card with parent mission metadata for SM-2 review. */
export interface ScenarioVocabCard extends ScenarioVocabItem {
  level: CefrLevel
  missionId: string
  missionTitle: string
  category: ScenarioCategory
}

export interface RolePlayTurn {
  speaker: 'partner' | 'you'
  german: string
  english: string
  phonetic: string
  hint?: string
}

export interface RolePlayMission {
  id: string
  title: string
  setting: string
  category: ScenarioCategory
  level: CefrLevel
  xpReward: number
  partnerName: string
  partnerRole: string
  turns: RolePlayTurn[]
  /** Essential scenario vocabulary enrolled into SM-2 on completion or manual add. */
  vocab: ScenarioVocabItem[]
}
