import { create } from 'zustand'
import { track } from '@vercel/analytics'
import {
  DEFAULT_PROFILE,
  getAllReviewStates,
  loadProfile,
  localDateKey,
  resetAllProgress,
  reviewStateOrDefault,
  saveProfile,
  saveReviewState,
  type CardReview,
  type LearnerProfile,
} from '@/db/db'
import { getGrammarCardsForLesson } from '@/curriculum/curriculum'
import { getScenarioVocabForMission } from '@/curriculum/dialogues'
import { initialReviewState, QUALITY_CORRECT, QUALITY_INCORRECT, schedule } from '@/srs/sm2'

export type AppTab = 'roadmap' | 'speak' | 'vocab' | 'profile'

/** Fires anonymous, cookieless usage events via Vercel Analytics without blocking offline mode. */
function safeTrack(eventName: string, payload?: Record<string, string | number>): void {
  try {
    track(eventName, payload)
  } catch {
    // Analytics is strictly non-blocking and optional.
  }
}

interface AppState {
  ready: boolean
  activeTab: AppTab
  activeLessonId: string | null
  activeMissionId: string | null
  profile: LearnerProfile
  reviewMap: Record<string, CardReview>

  init: () => Promise<void>
  setTab: (tab: AppTab) => void
  startLesson: (lessonId: string) => void
  closeLesson: () => void
  startMission: (missionId: string) => void
  closeMission: () => void
  completeLesson: (lessonId: string, earnedXp: number) => Promise<void>
  completeMission: (missionId: string, earnedXp: number) => Promise<void>
  recordSpokenDrill: (score: number, bonusXp?: number) => Promise<void>
  reviewSrsCard: (cardId: string, correct: boolean) => Promise<void>
  /** Enrolls a Goethe dictionary word into the learner's personal SM-2 review deck. */
  enrollCardForReview: (cardId: string) => Promise<void>
  updateSettings: (
    patch: Partial<
      Pick<LearnerProfile, 'name' | 'startingLevel' | 'dailyXpGoal' | 'slowAudioDefault'>
    >,
  ) => Promise<void>
  resetProgress: () => Promise<void>
}

function applyXpAndStreak(profile: LearnerProfile, addedXp: number): LearnerProfile {
  const today = localDateKey()
  const isNewStudyDay = profile.lastStudyDate !== today

  let nextStreak = profile.streak
  if (isNewStudyDay) {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const wasYesterday = profile.lastStudyDate === localDateKey(yesterday)
    nextStreak = wasYesterday ? profile.streak + 1 : 1
  }

  return {
    ...profile,
    xp: profile.xp + addedXp,
    todayXp: (isNewStudyDay ? 0 : profile.todayXp) + addedXp,
    todayLessonsCount: isNewStudyDay ? 0 : profile.todayLessonsCount,
    todayReviewsCount: isNewStudyDay ? 0 : profile.todayReviewsCount,
    todaySpokenCount: isNewStudyDay ? 0 : profile.todaySpokenCount,
    todayMissionsCount: isNewStudyDay ? 0 : profile.todayMissionsCount,
    lastStudyDate: today,
    streak: nextStreak,
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  ready: false,
  activeTab: 'roadmap',
  activeLessonId: null,
  activeMissionId: null,
  profile: DEFAULT_PROFILE,
  reviewMap: {},

  init: async () => {
    const [profile, reviews] = await Promise.all([loadProfile(), getAllReviewStates()])
    const reviewMap: Record<string, CardReview> = {}
    for (const r of reviews) {
      reviewMap[r.cardId] = r
    }
    // Every learner lands directly on their stepping-stone Roadmap.
    set({ ready: true, profile, reviewMap, activeTab: 'roadmap' })
  },

  setTab: (tab) => set({ activeTab: tab, activeLessonId: null, activeMissionId: null }),
  startLesson: (lessonId) => set({ activeLessonId: lessonId }),
  closeLesson: () => set({ activeLessonId: null }),
  startMission: (missionId) => set({ activeMissionId: missionId }),
  closeMission: () => set({ activeMissionId: null }),

  completeLesson: async (lessonId, earnedXp) => {
    const { profile, reviewMap } = get()
    const completed = profile.completedLessonIds.includes(lessonId)
      ? profile.completedLessonIds
      : [...profile.completedLessonIds, lessonId]

    const base = applyXpAndStreak(profile, earnedXp)
    const nextProfile: LearnerProfile = {
      ...base,
      completedLessonIds: completed,
      todayLessonsCount: base.todayLessonsCount + 1,
    }

    // Automatically enroll this lesson's grammar & spoken-pattern SRS cards into SM-2 (due tomorrow).
    const lessonGrammarCards = getGrammarCardsForLesson(lessonId)
    const updatedReviewMap = { ...reviewMap }
    const oneDayMs = 24 * 60 * 60 * 1000
    const persistTasks: Array<Promise<void>> = [saveProfile(nextProfile)]

    for (const gCard of lessonGrammarCards) {
      if (!updatedReviewMap[gCard.id]) {
        const initState = { ...initialReviewState(), dueDate: Date.now() + oneDayMs }
        updatedReviewMap[gCard.id] = { cardId: gCard.id, ...initState }
        persistTasks.push(saveReviewState(gCard.id, initState))
      }
    }

    set({ profile: nextProfile, reviewMap: updatedReviewMap })
    await Promise.all(persistTasks)
    safeTrack('lesson_completed', { lessonId })
  },

  completeMission: async (missionId, earnedXp) => {
    const { profile: current, reviewMap } = get()
    const completed = current.completedMissionIds.includes(missionId)
      ? current.completedMissionIds
      : [...current.completedMissionIds, missionId]

    const base = applyXpAndStreak(current, earnedXp)
    const next: LearnerProfile = {
      ...base,
      completedMissionIds: completed,
      todayMissionsCount: base.todayMissionsCount + 1,
    }

    // Automatically enroll this scenario's essential vocabulary cards into SM-2 (due tomorrow).
    const scenarioCards = getScenarioVocabForMission(missionId)
    const updatedReviewMap = { ...reviewMap }
    const oneDayMs = 24 * 60 * 60 * 1000
    const persistTasks: Array<Promise<void>> = [saveProfile(next)]

    for (const sCard of scenarioCards) {
      if (!updatedReviewMap[sCard.id]) {
        const initState = { ...initialReviewState(), dueDate: Date.now() + oneDayMs }
        updatedReviewMap[sCard.id] = { cardId: sCard.id, ...initState }
        persistTasks.push(saveReviewState(sCard.id, initState))
      }
    }

    set({ profile: next, reviewMap: updatedReviewMap })
    await Promise.all(persistTasks)
    safeTrack('mission_completed', { missionId })
  },

  recordSpokenDrill: async (score, bonusXp = 5) => {
    const current = get().profile
    const base = applyXpAndStreak(current, bonusXp)
    const next: LearnerProfile = {
      ...base,
      todaySpokenCount: base.todaySpokenCount + 1,
      spokenDrillsCompleted: current.spokenDrillsCompleted + 1,
      speakingScoreSum: current.speakingScoreSum + score,
      speakingScoreCount: current.speakingScoreCount + 1,
    }
    set({ profile: next })
    await saveProfile(next)
    safeTrack('speaking_drill', { score })
  },

  reviewSrsCard: async (cardId, correct) => {
    const { reviewMap, profile } = get()
    const prev = reviewStateOrDefault(reviewMap[cardId])
    const updated = schedule(prev, correct ? QUALITY_CORRECT : QUALITY_INCORRECT)
    const cardReview: CardReview = { cardId, ...updated }

    const base = applyXpAndStreak(profile, correct ? 5 : 2)
    const nextProfile: LearnerProfile = {
      ...base,
      todayReviewsCount: base.todayReviewsCount + 1,
    }
    set({
      reviewMap: { ...reviewMap, [cardId]: cardReview },
      profile: nextProfile,
    })

    await Promise.all([saveReviewState(cardId, updated), saveProfile(nextProfile)])
  },

  enrollCardForReview: async (cardId) => {
    const { reviewMap } = get()
    if (reviewMap[cardId]) return
    const initState = initialReviewState()
    const entry: CardReview = { cardId, ...initState }
    set({ reviewMap: { ...reviewMap, [cardId]: entry } })
    await saveReviewState(cardId, initState)
  },

  updateSettings: async (patch) => {
    const next: LearnerProfile = { ...get().profile, ...patch }
    set({ profile: next })
    await saveProfile(next)
  },

  resetProgress: async () => {
    const fresh = await resetAllProgress()
    set({ profile: fresh, reviewMap: {}, activeLessonId: null, activeMissionId: null })
  },
}))
