// Standard SM-2 spaced-repetition algorithm (the same scheduling model Anki's
// core is based on). Quality is 0-5; our exercises only produce a binary
// correct/incorrect signal, so callers map that to QUALITY_CORRECT / QUALITY_INCORRECT.
export const QUALITY_CORRECT = 4
export const QUALITY_INCORRECT = 1

export type ReviewState = {
  easeFactor: number
  intervalDays: number
  reps: number
  lapseCount: number
  dueDate: number // epoch ms
  lastReviewedAt: number
}

export function initialReviewState(now = Date.now()): ReviewState {
  return { easeFactor: 2.5, intervalDays: 0, reps: 0, lapseCount: 0, dueDate: now, lastReviewedAt: 0 }
}

export function schedule(prev: ReviewState, quality: number, now = Date.now()): ReviewState {
  const clampedQuality = Math.max(0, Math.min(5, quality))
  let { easeFactor, intervalDays, reps, lapseCount } = prev

  if (clampedQuality < 3) {
    reps = 0
    intervalDays = 1
    lapseCount += 1
  } else {
    if (reps === 0) intervalDays = 1
    else if (reps === 1) intervalDays = 6
    else intervalDays = Math.round(intervalDays * easeFactor)
    reps += 1
  }

  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - clampedQuality) * (0.08 + (5 - clampedQuality) * 0.02)))

  return {
    easeFactor,
    intervalDays,
    reps,
    lapseCount,
    dueDate: now + intervalDays * 24 * 60 * 60 * 1000,
    lastReviewedAt: now,
  }
}
