import Dexie, { type EntityTable } from 'dexie'
import { initialReviewState, type ReviewState } from '@/srs/sm2'

/**
 * Persistent learner profile stored 100% locally in the user's browser (IndexedDB).
 * Zero personal data is ever transmitted to or stored on any server.
 */
export interface LearnerProfile {
  id: number
  name: string
  /** Preferred CEFR starting level (A1, A2, or B1) persisted in IndexedDB. */
  startingLevel: 'A1' | 'A2' | 'B1'
  /** Daily XP goal (default 120 XP ≈ 1 hour/day split into 4 bite-sized blocks for A1->B1 in 3–4 months). */
  dailyXpGoal: number
  xp: number
  todayXp: number
  /** Daily 1-hour habit counters reset automatically each calendar day. */
  todayLessonsCount: number
  todayReviewsCount: number
  todaySpokenCount: number
  todayMissionsCount: number
  lastStudyDate: string
  streak: number
  completedLessonIds: string[]
  completedMissionIds: string[]
  spokenDrillsCompleted: number
  speakingScoreSum: number
  speakingScoreCount: number
  slowAudioDefault: boolean
  startedAt: string
}

/** Returns local calendar date as YYYY-MM-DD. */
export function localDateKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const DEFAULT_PROFILE: LearnerProfile = {
  id: 1,
  name: 'Learner',
  startingLevel: 'A1',
  dailyXpGoal: 120,
  xp: 0,
  todayXp: 0,
  todayLessonsCount: 0,
  todayReviewsCount: 0,
  todaySpokenCount: 0,
  todayMissionsCount: 0,
  lastStudyDate: '',
  streak: 0,
  completedLessonIds: [],
  completedMissionIds: [],
  spokenDrillsCompleted: 0,
  speakingScoreSum: 0,
  speakingScoreCount: 0,
  slowAudioDefault: false,
  startedAt: localDateKey(),
}

export type CardReview = ReviewState & { cardId: string }

class DeutschSchrittDB extends Dexie {
  profile!: EntityTable<LearnerProfile, 'id'>
  reviewState!: EntityTable<CardReview, 'cardId'>

  constructor() {
    super('deutschschritt')
    this.version(1).stores({
      profile: 'id',
      reviewState: 'cardId, dueDate',
    })
  }
}

export const db = new DeutschSchrittDB()

/** Loads the learner profile from IndexedDB and resets daily counters on a new calendar day. */
export async function loadProfile(): Promise<LearnerProfile> {
  const existing = await db.profile.get(1)
  if (!existing) {
    await db.profile.put(DEFAULT_PROFILE)
    return DEFAULT_PROFILE
  }

  const today = localDateKey()
  const merged: LearnerProfile = { ...DEFAULT_PROFILE, ...existing }

  if (merged.lastStudyDate && merged.lastStudyDate !== today) {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const isConsecutive = merged.lastStudyDate === localDateKey(yesterday)
    merged.todayXp = 0
    merged.todayLessonsCount = 0
    merged.todayReviewsCount = 0
    merged.todaySpokenCount = 0
    merged.todayMissionsCount = 0
    if (!isConsecutive) {
      merged.streak = 0
    }
    await db.profile.put(merged)
  }

  return merged
}

export async function saveProfile(profile: LearnerProfile): Promise<void> {
  await db.profile.put(profile)
}

export async function getAllReviewStates(): Promise<CardReview[]> {
  return db.reviewState.toArray()
}

export async function saveReviewState(cardId: string, state: ReviewState): Promise<void> {
  await db.reviewState.put({ cardId, ...state })
}

export function reviewStateOrDefault(existing: CardReview | undefined): ReviewState {
  return existing ?? initialReviewState()
}

export async function resetAllProgress(): Promise<LearnerProfile> {
  await db.reviewState.clear()
  const fresh: LearnerProfile = { ...DEFAULT_PROFILE, startedAt: localDateKey() }
  await db.profile.put(fresh)
  return fresh
}
