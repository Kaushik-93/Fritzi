/**
 * Subtle, zero-asset Web Audio API sound effects for DeutschSchritt.
 * Generates soft editorial chimes on the fly with zero external audio files
 * and respects a browser-local mute preference in localStorage.
 */

const SOUND_MUTE_STORAGE_KEY = 'deutschschritt_sound_muted'

let sharedAudioContext: AudioContext | null = null

/**
 * Lazily initialize and return a shared browser AudioContext.
 * Returns null in non-browser environments or when Web Audio API is unavailable.
 */
function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null

  const AudioCtx =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return null

  if (!sharedAudioContext) {
    try {
      sharedAudioContext = new AudioCtx()
    } catch {
      return null
    }
  }

  if (sharedAudioContext.state === 'suspended') {
    void sharedAudioContext.resume().catch(() => {
      // Ignore autoplay policy rejections until next user gesture
    })
  }

  return sharedAudioContext
}

/**
 * Check whether UI sound effects are currently muted by the learner.
 */
export function isSoundMuted(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return localStorage.getItem(SOUND_MUTE_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

/**
 * Persist the learner's sound effects mute preference in localStorage.
 */
export function setSoundMuted(muted: boolean): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(SOUND_MUTE_STORAGE_KEY, muted ? 'true' : 'false')
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Schedule a single soft sine-wave chime note with a smooth exponential decay.
 */
function scheduleTone(
  ctx: AudioContext,
  frequencyHz: number,
  startOffsetSec: number,
  durationSec: number,
  peakGain: number,
): void {
  const now = ctx.currentTime + startOffsetSec
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(frequencyHz, now)

  // Gentle attack and exponential release to avoid audible clicks
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + durationSec + 0.02)
}

/**
 * Play a quiet, warm two-note ascending chime for correct answers (C5 -> E5).
 */
export function playCorrectChime(): void {
  if (isSoundMuted()) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    scheduleTone(ctx, 523.25, 0, 0.16, 0.055)
    scheduleTone(ctx, 659.25, 0.075, 0.24, 0.06)
  } catch {
    // Never interrupt learning flow on audio synthesis errors
  }
}

/**
 * Play a calm, uplifting three-note triad chime for lesson completion (C5 -> E5 -> G5).
 */
export function playLessonCompleteChime(): void {
  if (isSoundMuted()) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    scheduleTone(ctx, 523.25, 0, 0.2, 0.055)
    scheduleTone(ctx, 659.25, 0.09, 0.22, 0.06)
    scheduleTone(ctx, 783.99, 0.18, 0.36, 0.065)
  } catch {
    // Never interrupt learning flow on audio synthesis errors
  }
}
