import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  Loader2,
  Mic,
  Play,
  RotateCcw,
  Snail,
  Square,
  Volume2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  evaluateSpokenGerman,
  isLocalRecorderSupported,
  speakGerman,
  startLocalVoiceRecording,
  stopSpeaking,
  type LocalRecordingSession,
  type SpeechEvaluation,
} from '@/lib/speech'
import {
  isLocalWhisperReady,
  onWhisperProgress,
  transcribeGermanOffline,
} from '@/lib/localWhisper'
import { cn } from '@/lib/utils'

interface AudioButtonsProps {
  /** German text to speak aloud. */
  text: string
  /** Optional compact size for inline examples. */
  compact?: boolean
  /** Auto-play once when mounted or when text changes. */
  autoPlay?: boolean
  /** Use slow speed when auto-playing. */
  slowDefault?: boolean
}

/**
 * Reusable German audio playback controls (Normal 1.0x + Slow 0.7x).
 */
export function GermanAudioButtons({
  text,
  compact = false,
  autoPlay = false,
  slowDefault = false,
}: AudioButtonsProps) {
  const [speakingMode, setSpeakingMode] = useState<'normal' | 'slow' | null>(null)

  useEffect(() => {
    if (!autoPlay) return
    const timer = window.setTimeout(() => {
      speakGerman(text, {
        slow: slowDefault,
        onStart: () => setSpeakingMode(slowDefault ? 'slow' : 'normal'),
        onEnd: () => setSpeakingMode(null),
      })
    }, 180)
    return () => {
      window.clearTimeout(timer)
      stopSpeaking()
    }
  }, [text, autoPlay, slowDefault])

  const play = (slow: boolean) => {
    speakGerman(text, {
      slow,
      onStart: () => setSpeakingMode(slow ? 'slow' : 'normal'),
      onEnd: () => setSpeakingMode(null),
    })
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <Button
        type="button"
        variant={speakingMode === 'normal' ? 'default' : 'secondary'}
        size={compact ? 'sm' : 'default'}
        onClick={() => play(false)}
        aria-label={`Listen to "${text}" at normal speed`}
      >
        <Volume2 className="size-4" />
        {!compact && <span>Listen</span>}
      </Button>
      <Button
        type="button"
        variant={speakingMode === 'slow' ? 'default' : 'outline'}
        size={compact ? 'sm' : 'default'}
        onClick={() => play(true)}
        aria-label={`Listen to "${text}" slowly`}
        title="Slow pronunciation (0.7×)"
      >
        <Snail className="size-4" />
        <span>0.7×</span>
      </Button>
    </div>
  )
}

interface SpeakRecorderProps {
  /** Target German sentence the learner should speak. */
  targetGerman: string
  /** Called whenever the learner gets a scored evaluation or confirms aloud practice. */
  onEvaluated: (evaluation: SpeechEvaluation) => void
  /** Optional reset key (e.g., step index) to clear previous recording state. */
  resetKey?: string | number
}

/**
 * 100% Client-Side German Speaking & Pronunciation Evaluator.
 * Records audio locally via MediaRecorder, transcribes in a Web Worker using
 * open-source Whisper Tiny (quantized ONNX/WASM — zero cloud speech API, zero LLM),
 * and scores word-by-word pronunciation alongside instant playback comparison.
 */
export function SpeakRecorder({ targetGerman, onEvaluated, resetKey }: SpeakRecorderProps) {
  const localSupported = isLocalRecorderSupported()

  const [recording, setRecording] = useState(false)
  const [transcribing, setTranscribing] = useState(false)
  const [modelProgress, setModelProgress] = useState<number>(isLocalWhisperReady() ? 100 : 0)
  const [micLevel, setMicLevel] = useState(0)
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [evaluation, setEvaluation] = useState<SpeechEvaluation | null>(null)

  const localSessionRef = useRef<LocalRecordingSession | null>(null)
  const audioElRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const unsub = onWhisperProgress((pct) => setModelProgress(pct))
    return () => {
      unsub()
    }
  }, [])

  useEffect(() => {
    localSessionRef.current?.cancel()
    localSessionRef.current = null
    if (recordedUrl) URL.revokeObjectURL(recordedUrl)

    setRecording(false)
    setTranscribing(false)
    setMicLevel(0)
    setRecordedUrl(null)
    setNotice(null)
    setEvaluation(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, targetGerman])

  useEffect(() => {
    return () => {
      localSessionRef.current?.cancel()
    }
  }, [])

  const toggleRecording = async () => {
    if (recording) {
      localSessionRef.current?.stop()
      localSessionRef.current = null
      setRecording(false)
      setMicLevel(0)
      return
    }

    stopSpeaking()
    setNotice(null)
    setEvaluation(null)
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl)
      setRecordedUrl(null)
    }

    setRecording(true)
    const session = await startLocalVoiceRecording({
      onLevel: (lvl) => setMicLevel(lvl),
      onComplete: async (url, blob) => {
        setRecording(false)
        setMicLevel(0)
        setRecordedUrl(url)
        setTranscribing(true)

        try {
          const transcript = await transcribeGermanOffline(blob)
          setTranscribing(false)
          if (!transcript) {
            setNotice(
              'No German words were detected. Play your recording below, speak a little closer to the mic, and try again.',
            )
            return
          }
          const result = evaluateSpokenGerman(targetGerman, transcript)
          setEvaluation(result)
          onEvaluated(result)
        } catch (err) {
          setTranscribing(false)
          const msg = err instanceof Error ? err.message : 'Local speech model unavailable.'
          setNotice(
            `Could not auto-grade (${msg}). You can still play your recording below and compare with native German audio.`,
          )
        }
      },
      onError: (msg) => {
        setRecording(false)
        setMicLevel(0)
        setNotice(msg)
      },
    })

    if (session) {
      localSessionRef.current = session
    } else {
      setRecording(false)
    }
  }

  const confirmSelfCheck = (score: number, feedback: string) => {
    const manualEval: SpeechEvaluation = {
      score,
      passed: score >= 70,
      words: targetGerman.split(/\s+/).map((word) => ({ word, status: 'match' })),
      feedback,
      transcript: recordedUrl ? '(Recorded & self-checked)' : '(Practiced aloud)',
    }
    setEvaluation(manualEval)
    onEvaluated(manualEval)
  }

  return (
    <div className="space-y-3">
      {/* Primary Recording Action */}
      <div className="flex flex-wrap items-center gap-3">
        {localSupported ? (
          <div className="relative">
            {recording && (
              <span className="pointer-events-none absolute inset-0 rounded-lg bg-destructive/40 animate-pulse-ring" />
            )}
            <Button
              type="button"
              size="lg"
              disabled={transcribing}
              variant={recording ? 'destructive' : 'default'}
              onClick={() => void toggleRecording()}
              className="relative min-w-48"
            >
              {recording ? (
                <Square className="size-4 fill-current" />
              ) : transcribing ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Mic className="size-4" />
              )}
              <span>
                {recording
                  ? 'Stop & Check German'
                  : transcribing
                    ? 'Checking pronunciation…'
                    : evaluation
                      ? 'Try Speaking Again'
                      : 'Tap to Speak German'}
              </span>
            </Button>
          </div>
        ) : (
          <Badge variant="warning">Microphone recording unavailable in this browser</Badge>
        )}

        {!evaluation && !recording && !transcribing && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              confirmSelfCheck(
                85,
                'Logged! Keep speaking out loud whenever you have a quiet moment.',
              )
            }
          >
            <CheckCircle2 className="size-4" />
            <span>I said it aloud</span>
          </Button>
        )}
      </div>

      {/* Live Mic Level Bar */}
      {recording && (
        <div className="space-y-1.5 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-primary">Listening to your German…</span>
            <span className="text-muted-foreground">Tap Stop when finished</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-75"
              style={{ width: `${Math.max(8, Math.round(micLevel * 100))}%` }}
            />
          </div>
        </div>
      )}

      {/* Local Whisper Loading / Transcribing Progress */}
      {transcribing && (
        <div className="space-y-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-primary">
              <Loader2 className="size-3.5 animate-spin" />
              {modelProgress > 0 && modelProgress < 100
                ? 'Downloading local Whisper German model (one-time cache)…'
                : 'Transcribing your German locally…'}
            </span>
            {modelProgress > 0 && modelProgress < 100 && (
              <span className="text-muted-foreground">{modelProgress}%</span>
            )}
          </div>
          {modelProgress > 0 && modelProgress < 100 && <Progress value={modelProgress} />}
        </div>
      )}

      {notice && (
        <div className="rounded-lg border border-warning/40 bg-warning/10 px-3.5 py-2.5 text-xs text-warning">
          {notice}
        </div>
      )}

      {/* Word-by-Word Pronunciation Evaluation */}
      {evaluation && (
        <div
          className={cn(
            'space-y-3 rounded-xl border p-4',
            evaluation.passed
              ? 'border-success/40 bg-success/10'
              : 'border-warning/40 bg-warning/10',
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={evaluation.passed ? 'success' : 'warning'}>
                {evaluation.score}% match
              </Badge>
              <span className="text-xs text-muted-foreground">
                Heard: &ldquo;{evaluation.transcript}&rdquo;
              </span>
            </div>
            {!evaluation.passed && localSupported && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void toggleRecording()}
              >
                <RotateCcw className="size-3.5" />
                Retry
              </Button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {evaluation.words.map((item, idx) => (
              <span
                key={`${item.word}-${idx}`}
                className={cn(
                  'rounded-md px-2 py-0.5 text-sm font-medium',
                  item.status === 'match' && 'bg-success/20 text-success',
                  item.status === 'close' && 'bg-warning/20 text-warning',
                  item.status === 'miss' && 'bg-destructive/20 text-destructive',
                )}
              >
                {item.word}
              </span>
            ))}
          </div>

          <p className="text-sm text-foreground/90">{evaluation.feedback}</p>
        </div>
      )}

      {/* Always show recorded playback comparison when available */}
      {recordedUrl && !recording && !transcribing && (
        <div className="space-y-2.5 rounded-xl border border-border bg-background/70 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              Compare your voice with native German
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  void audioElRef.current?.play()
                }}
              >
                <Play className="size-3.5" />
                Play Mine
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => speakGerman(targetGerman, { slow: false })}
              >
                <Volume2 className="size-3.5" />
                Play Native
              </Button>
              {!evaluation && (
                <Button
                  type="button"
                  variant="success"
                  size="sm"
                  onClick={() =>
                    confirmSelfCheck(
                      90,
                      'Sehr gut! Comparing your voice against native audio builds muscle memory fast.',
                    )
                  }
                >
                  <CheckCircle2 className="size-3.5" />
                  Sounded Good!
                </Button>
              )}
            </div>
          </div>
          <audio ref={audioElRef} src={recordedUrl} controls className="h-8 w-full" />
        </div>
      )}
    </div>
  )
}
