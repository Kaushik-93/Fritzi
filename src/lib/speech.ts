/**
 * Zero-LLM German Speech Engine built on browser-native Web Speech APIs.
 * Provides:
 *  - High-clarity German (de-DE) Text-to-Speech at normal or slow (0.68x) speed
 *  - German Speech Recognition for hands-on speaking drills
 *  - Deterministic word-by-word pronunciation evaluation with fuzzy Levenshtein matching
 */

export type SpeechWordStatus = 'match' | 'close' | 'miss'

export interface EvaluatedWord {
  /** Original display word from the target phrase. */
  word: string
  /** Match classification for color-coded learner feedback. */
  status: SpeechWordStatus
}

export interface SpeechEvaluation {
  /** Overall accuracy percentage (0–100). */
  score: number
  /** True when the learner clears the speaking threshold (>= 70%). */
  passed: boolean
  /** Word-by-word breakdown aligned to the target phrase. */
  words: EvaluatedWord[]
  /** Encouraging, actionable single-sentence coaching tip. */
  feedback: string
  /** Raw transcript recognized by the browser. */
  transcript: string
}

/**
 * Selects the best available German voice on the user's device.
 * Prefers natural de-DE voices (e.g., Apple Anna/Helena, Google Deutsch, Microsoft Katja).
 */
function pickGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  if (voices.length === 0) return null

  const germanVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('de'))
  if (germanVoices.length === 0) return null

  const preferredNames = ['anna', 'google deutsch', 'helena', 'katja', 'petra', 'markus', 'stefan']
  for (const hint of preferredNames) {
    const found = germanVoices.find((v) => v.name.toLowerCase().includes(hint))
    if (found) return found
  }

  return germanVoices.find((v) => v.lang.toLowerCase() === 'de-de') ?? germanVoices[0]
}

/**
 * Snapshot broadcast to speech synthesis subscribers for real-time UI & avatar lip-sync.
 */
export interface SpeechEventState {
  /** True while a German utterance is actively being spoken by speechSynthesis. */
  speaking: boolean
  /** The German text currently being spoken (empty string when idle). */
  text: string
  /** Monotonically increasing counter incremented on speech start and each boundary event. */
  boundaryTick: number
  /** Current character offset in `text` reported by speechSynthesis `onboundary` for phoneme-to-viseme lip-sync. */
  charIndex: number
}

export type SpeechEventListener = (state: SpeechEventState) => void
export type RecordingEventListener = (recording: boolean) => void

let activeUtteranceId = 0
let currentSpeechState: SpeechEventState = {
  speaking: false,
  text: '',
  boundaryTick: 0,
  charIndex: 0,
}

const speechListeners = new Set<SpeechEventListener>()
const recordingListeners = new Set<RecordingEventListener>()
let currentRecordingState = false

/**
 * Broadcasts the latest speech synthesis state to all registered listeners.
 */
function emitSpeechState(next: SpeechEventState): void {
  currentSpeechState = next
  speechListeners.forEach((listener) => {
    try {
      listener(next)
    } catch {
      // Isolate subscriber errors so speech playback never breaks.
    }
  })
}

/**
 * Broadcasts local microphone recording status to interested UI listeners (e.g., TutorAvatar).
 */
function emitRecordingState(recording: boolean): void {
  if (currentRecordingState === recording) return
  currentRecordingState = recording
  recordingListeners.forEach((listener) => {
    try {
      listener(recording)
    } catch {
      // Isolate subscriber errors so recording never breaks.
    }
  })
}

/**
 * Returns the latest speech synthesis snapshot for components initializing mid-utterance.
 */
export function getSpeechEventState(): SpeechEventState {
  return { ...currentSpeechState }
}

/**
 * Subscribes to live German speechSynthesis lifecycle and boundary events.
 * Ideal for driving real-time avatar lip-sync and speaking indicators.
 *
 * @param listener Callback invoked on start, word/char boundary, end, and error events.
 * @returns Unsubscribe cleanup function.
 */
export function subscribeSpeechEvents(listener: SpeechEventListener): () => void {
  speechListeners.add(listener)
  return () => {
    speechListeners.delete(listener)
  }
}

/**
 * Subscribes to local microphone recording start/stop events.
 * Allows companions like TutorAvatar to react with an attentive listening state.
 *
 * @param listener Callback receiving true while recording and false when stopped.
 * @returns Unsubscribe cleanup function.
 */
export function subscribeRecordingEvents(listener: RecordingEventListener): () => void {
  recordingListeners.add(listener)
  return () => {
    recordingListeners.delete(listener)
  }
}

/**
 * Checks whether browser Text-to-Speech is available.
 */
export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/**
 * Speaks a German phrase aloud using the browser's native speech synthesis engine.
 * Cancels any currently playing utterance to keep audio responsive and broadcasts
 * live lifecycle + word-boundary events to `subscribeSpeechEvents` subscribers.
 */
export function speakGerman(
  text: string,
  options: { slow?: boolean; onStart?: () => void; onEnd?: () => void } = {},
): void {
  const utteranceId = ++activeUtteranceId

  if (!isTtsSupported()) {
    if (currentSpeechState.speaking) {
      emitSpeechState({
        speaking: false,
        text: '',
        boundaryTick: currentSpeechState.boundaryTick,
        charIndex: 0,
      })
    }
    options.onEnd?.()
    return
  }

  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'de-DE'
  utterance.rate = options.slow ? 0.68 : 0.96
  utterance.pitch = 1.0

  const voice = pickGermanVoice()
  if (voice) {
    utterance.voice = voice
  }

  utterance.onstart = () => {
    if (utteranceId !== activeUtteranceId) return
    emitSpeechState({
      speaking: true,
      text,
      boundaryTick: currentSpeechState.boundaryTick + 1,
      charIndex: 0,
    })
    options.onStart?.()
  }

  utterance.onboundary = (event) => {
    if (utteranceId !== activeUtteranceId) return
    emitSpeechState({
      speaking: true,
      text,
      boundaryTick: currentSpeechState.boundaryTick + 1,
      charIndex: typeof event.charIndex === 'number' ? event.charIndex : currentSpeechState.charIndex,
    })
  }

  utterance.onend = () => {
    if (utteranceId === activeUtteranceId) {
      emitSpeechState({
        speaking: false,
        text: '',
        boundaryTick: currentSpeechState.boundaryTick,
        charIndex: 0,
      })
    }
    options.onEnd?.()
  }

  utterance.onerror = () => {
    if (utteranceId === activeUtteranceId) {
      emitSpeechState({
        speaking: false,
        text: '',
        boundaryTick: currentSpeechState.boundaryTick,
        charIndex: 0,
      })
    }
    options.onEnd?.()
  }

  window.speechSynthesis.speak(utterance)
}

/**
 * Stops any ongoing German speech playback immediately and resets speech listeners.
 */
export function stopSpeaking(): void {
  activeUtteranceId++
  if (currentSpeechState.speaking) {
    emitSpeechState({
      speaking: false,
      text: '',
      boundaryTick: currentSpeechState.boundaryTick,
      charIndex: 0,
    })
  }
  if (isTtsSupported()) {
    window.speechSynthesis.cancel()
  }
}

/** Minimal browser SpeechRecognition type definitions (standard + webkit). */
interface BrowserSpeechRecognition extends EventTarget {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

interface BrowserSpeechRecognitionEvent {
  results: {
    length: number
    [index: number]: {
      isFinal: boolean
      0: { transcript: string; confidence: number }
    }
  }
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

/**
 * Returns true if the current browser supports Web Speech Recognition.
 */
export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null
}

export interface ListenHandle {
  stop: () => void
  abort: () => void
}

/**
 * Starts a German (de-DE) speech recognition session for a single spoken phrase.
 * Returns a handle allowing the caller to stop or abort listening at any time.
 */
export function listenGerman(callbacks: {
  onInterim?: (text: string) => void
  onResult: (finalTranscript: string) => void
  onError: (reason: string, code?: string) => void
  onEnd?: () => void
}): ListenHandle | null {
  const Ctor = getRecognitionCtor()
  if (!Ctor) {
    callbacks.onError(
      'Browser speech recognition is unavailable here. Use Offline Voice Recorder below to record and compare your voice.',
      'unsupported',
    )
    return null
  }

  const recognition = new Ctor()
  recognition.lang = 'de-DE'
  recognition.continuous = false
  recognition.interimResults = true
  recognition.maxAlternatives = 3

  let finalized = false
  let latestTranscript = ''

  recognition.onresult = (event) => {
    let interim = ''
    let finalText = ''
    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i]
      if (result.isFinal) {
        finalText += result[0].transcript
      } else {
        interim += result[0].transcript
      }
    }

    if (finalText.trim()) {
      finalized = true
      latestTranscript = finalText.trim()
      callbacks.onResult(latestTranscript)
    } else if (interim.trim()) {
      latestTranscript = interim.trim()
      callbacks.onInterim?.(latestTranscript)
    }
  }

  recognition.onerror = (event) => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      callbacks.onError(
        'Microphone permission was denied. Enable mic access in your browser settings or practice silently.',
        event.error,
      )
    } else if (event.error === 'network') {
      callbacks.onError(
        'Cloud speech recognition is unavailable in this browser/webview. Switched to Offline Voice Recorder so you can record and compare with native German audio.',
        'network',
      )
    } else if (event.error === 'no-speech') {
      callbacks.onError(
        'No speech detected. Tap the mic and speak clearly near your microphone.',
        'no-speech',
      )
    } else if (event.error !== 'aborted') {
      callbacks.onError(
        `Microphone error (${event.error}). Switched to Offline Voice Recorder.`,
        event.error,
      )
    }
  }

  recognition.onend = () => {
    if (!finalized && latestTranscript.trim()) {
      finalized = true
      callbacks.onResult(latestTranscript.trim())
    }
    callbacks.onEnd?.()
  }

  try {
    recognition.start()
  } catch {
    callbacks.onError('Could not start microphone. Please try again.', 'start-failed')
    return null
  }

  return {
    stop: () => recognition.stop(),
    abort: () => recognition.abort(),
  }
}

/**
 * Checks whether local MediaRecorder audio capture is available (100% offline, no cloud speech needed).
 */
export function isLocalRecorderSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'
  )
}

export interface LocalRecordingSession {
  stop: () => void
  cancel: () => void
}

/**
 * Records the learner's voice locally using MediaRecorder + Web Audio AnalyserNode
 * for live volume meter feedback. Requires zero network connectivity.
 */
export async function startLocalVoiceRecording(callbacks: {
  onLevel?: (level: number) => void
  onComplete: (audioUrl: string, blob: Blob, durationMs: number) => void
  onError: (message: string) => void
}): Promise<LocalRecordingSession | null> {
  if (!isLocalRecorderSupported()) {
    callbacks.onError('Audio recording is not supported in this browser.')
    return null
  }

  let stream: MediaStream
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  } catch {
    callbacks.onError('Microphone permission was denied. Allow mic access or tap "I said it aloud".')
    return null
  }

  const chunks: BlobPart[] = []
  const startedAt = Date.now()
  let cancelled = false

  // Optional live volume meter via AudioContext
  let audioCtx: AudioContext | null = null
  let rafId: number | null = null

  const cleanupAudio = () => {
    emitRecordingState(false)
    if (rafId !== null) cancelAnimationFrame(rafId)
    if (audioCtx && audioCtx.state !== 'closed') {
      void audioCtx.close()
    }
    stream.getTracks().forEach((track) => track.stop())
  }

  try {
    audioCtx = new AudioContext()
    const source = audioCtx.createMediaStreamSource(stream)
    const analyser = audioCtx.createAnalyser()
    analyser.fftSize = 256
    source.connect(analyser)
    const data = new Uint8Array(analyser.frequencyBinCount)

    const tick = () => {
      analyser.getByteTimeDomainData(data)
      let sum = 0
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128
        sum += v * v
      }
      const rms = Math.sqrt(sum / data.length)
      callbacks.onLevel?.(Math.min(1, rms * 4.5))
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
  } catch {
    // Volume meter is purely visual; recording continues even if AudioContext fails.
  }

  const recorder = new MediaRecorder(stream)
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data)
  }

  recorder.onstop = () => {
    cleanupAudio()
    if (cancelled) return
    const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
    const url = URL.createObjectURL(blob)
    callbacks.onComplete(url, blob, Date.now() - startedAt)
  }

  recorder.onerror = () => {
    cleanupAudio()
    callbacks.onError('Recording failed. Please try again or use silent practice.')
  }

  recorder.start()
  emitRecordingState(true)

  return {
    stop: () => {
      if (recorder.state !== 'inactive') recorder.stop()
    },
    cancel: () => {
      cancelled = true
      if (recorder.state !== 'inactive') recorder.stop()
      else cleanupAudio()
    },
  }
}

/**
 * Normalizes German text for resilient speech-recognition comparison.
 * Strips punctuation, lowercases, and folds common umlaut/ß variants gently.
 */
function normalizeGermanToken(token: string): string {
  return token
    .toLowerCase()
    .replace(/[.,!?;:"'„“”()–—-]/g, '')
    .replace(/ß/g, 'ss')
    .trim()
}

/**
 * Computes Levenshtein edit distance between two normalized strings.
 */
function editDistance(a: string, b: string): number {
  if (a === b) return 0
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length

  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  const curr = new Array<number>(b.length + 1)

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost)
    }
    for (let j = 0; j <= b.length; j++) {
      prev[j] = curr[j]
    }
  }
  return prev[b.length]
}

/**
 * Evaluates a spoken German transcript against a target phrase without any LLM.
 * Produces a 0–100 score, pass/fail flag, and word-by-word color status.
 */
export function evaluateSpokenGerman(target: string, spoken: string): SpeechEvaluation {
  const displayWords = target.trim().split(/\s+/).filter(Boolean)
  const targetNorm = displayWords.map(normalizeGermanToken).filter(Boolean)
  const spokenNorm = spoken
    .trim()
    .split(/\s+/)
    .map(normalizeGermanToken)
    .filter(Boolean)

  if (targetNorm.length === 0) {
    return { score: 100, passed: true, words: [], feedback: 'Great job!', transcript: spoken }
  }

  const usedSpoken = new Set<number>()
  let points = 0

  const evaluated: EvaluatedWord[] = displayWords.map((word) => {
    const norm = normalizeGermanToken(word)
    if (!norm) return { word, status: 'match' }

    // Find the closest unused spoken word
    let bestIdx = -1
    let bestSimilarity = 0

    spokenNorm.forEach((candidate, idx) => {
      if (usedSpoken.has(idx)) return
      const maxLen = Math.max(norm.length, candidate.length)
      const sim = maxLen === 0 ? 1 : 1 - editDistance(norm, candidate) / maxLen
      if (sim > bestSimilarity) {
        bestSimilarity = sim
        bestIdx = idx
      }
    })

    if (bestIdx !== -1 && bestSimilarity >= 0.8) {
      usedSpoken.add(bestIdx)
      points += 1
      return { word, status: 'match' }
    }
    if (bestIdx !== -1 && bestSimilarity >= 0.55) {
      usedSpoken.add(bestIdx)
      points += 0.6
      return { word, status: 'close' }
    }
    return { word, status: 'miss' }
  })

  const score = Math.round((points / targetNorm.length) * 100)
  const passed = score >= 70

  let feedback: string
  if (score >= 92) {
    feedback = 'Ausgezeichnet! Crisp pronunciation and natural rhythm.'
  } else if (score >= 70) {
    feedback = 'Sehr gut! Clear enough to be understood—tap slow audio to polish any amber words.'
  } else if (score >= 45) {
    feedback = 'Close! Play the slow (0.7×) audio once, shadow each syllable, and try again.'
  } else {
    feedback = 'Let’s break it down: listen at 0.7× speed first, then repeat out loud.'
  }

  return { score, passed, words: evaluated, feedback, transcript: spoken }
}
