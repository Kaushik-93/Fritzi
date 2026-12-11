import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react'
import { ALL_LESSONS, getLessonById, getModuleForLesson } from '@/curriculum/curriculum'
import type { LessonStep } from '@/curriculum/types'
import { useAppStore } from '@/state/store'
import { GermanAudioButtons, SpeakRecorder } from '@/components/SpeechControls'
import { TutorAvatar, type TutorMood } from '@/components/TutorAvatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { stopSpeaking, type SpeechEvaluation } from '@/lib/speech'
import { cn } from '@/lib/utils'

/** Deterministically shuffles an array copy for word-bank sentence builders. */
function shuffleTokens(tokens: string[]): string[] {
  const copy = [...tokens]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Interactive bite-sized lesson runner.
 * Steps smoothly through micro-explanations ("bits"), listening drills,
 * speaking practice, sentence builders, and quick recall without any LLM.
 */
export function LessonRunnerScreen() {
  const activeLessonId = useAppStore((s) => s.activeLessonId)
  const slowDefault = useAppStore((s) => s.profile.slowAudioDefault)
  const closeLesson = useAppStore((s) => s.closeLesson)
  const startLesson = useAppStore((s) => s.startLesson)
  const completeLesson = useAppStore((s) => s.completeLesson)
  const recordSpokenDrill = useAppStore((s) => s.recordSpokenDrill)

  const lesson = activeLessonId ? getLessonById(activeLessonId) : undefined
  const parentModule = activeLessonId ? getModuleForLesson(activeLessonId) : undefined

  const [stepIdx, setStepIdx] = useState(0)
  const [combo, setCombo] = useState(0)
  const [bonusXp, setBonusXp] = useState(0)
  const [finished, setFinished] = useState(false)

  // Per-step interactive state
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [builtTokens, setBuiltTokens] = useState<number[]>([])
  const [buildSubmitted, setBuildSubmitted] = useState(false)
  const [speakEval, setSpeakEval] = useState<SpeechEvaluation | null>(null)

  const currentStep: LessonStep | undefined = lesson?.steps[stepIdx]

  const shuffledBank = useMemo(() => {
    if (currentStep?.type !== 'build') return []
    return shuffleTokens(currentStep.tokens)
  }, [currentStep])

  const nextLessonInPath = useMemo(() => {
    if (!lesson) return null
    const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id)
    return idx >= 0 && idx + 1 < ALL_LESSONS.length ? ALL_LESSONS[idx + 1] : null
  }, [lesson])

  // Reset state whenever switching lessons
  useEffect(() => {
    setStepIdx(0)
    setCombo(0)
    setBonusXp(0)
    setFinished(false)
    setSelectedOption(null)
    setBuiltTokens([])
    setBuildSubmitted(false)
    setSpeakEval(null)
    return () => stopSpeaking()
  }, [activeLessonId])

  if (!lesson || !currentStep) {
    return null
  }

  const totalSteps = lesson.steps.length
  const progressPct = finished ? 100 : Math.round((stepIdx / totalSteps) * 100)

  const canContinue = (() => {
    if (currentStep.type === 'bit') return true
    if (currentStep.type === 'speak') return speakEval !== null
    if (currentStep.type === 'listen' || currentStep.type === 'mc') return selectedOption !== null
    if (currentStep.type === 'build') return buildSubmitted
    return false
  })()

  const handleOptionPick = (option: string, correctAnswer: string) => {
    if (selectedOption !== null) return
    setSelectedOption(option)
    if (option === correctAnswer) {
      setCombo((c) => c + 1)
      setBonusXp((x) => x + 5)
    } else {
      setCombo(0)
    }
  }

  const handleBuildCheck = () => {
    if (currentStep.type !== 'build' || buildSubmitted) return
    const builtSentence = builtTokens.map((i) => shuffledBank[i]).join(' ')
    setBuildSubmitted(true)
    if (builtSentence === currentStep.answer) {
      setCombo((c) => c + 1)
      setBonusXp((x) => x + 5)
    } else {
      setCombo(0)
    }
  }

  const handleSpeakEvaluated = (result: SpeechEvaluation) => {
    setSpeakEval(result)
    void recordSpokenDrill(result.score, 0)
    if (result.passed) {
      setCombo((c) => c + 1)
      setBonusXp((x) => x + 8)
    } else {
      setCombo(0)
    }
  }

  const handleNext = async () => {
    stopSpeaking()
    if (stepIdx + 1 < totalSteps) {
      setStepIdx((i) => i + 1)
      setSelectedOption(null)
      setBuiltTokens([])
      setBuildSubmitted(false)
      setSpeakEval(null)
    } else {
      const totalEarned = lesson.xpReward + bonusXp
      await completeLesson(lesson.id, totalEarned)
      setFinished(true)
    }
  }

  // Derive Fritzi's contextual mood and short German/English encouragement for the active step
  const avatarState: { mood: TutorMood; message: string } = (() => {
    if (currentStep.type === 'bit') {
      return {
        mood: stepIdx === 0 ? 'waving' : 'idle',
        message:
          stepIdx === 0
            ? 'Hallo! I’m Fritzi — tap any German phrase below and I’ll read it aloud with you.'
            : 'Los geht’s! Tap any German phrase below — I’ll read it aloud with you.',
      }
    }
    if (currentStep.type === 'speak') {
      if (speakEval) {
        return speakEval.passed
          ? { mood: 'celebrating', message: 'Wunderbar! Crisp and natural pronunciation.' }
          : { mood: 'encouraging', message: 'Fast geschafft! Listen at 0.7× speed and try once more.' }
      }
      return {
        mood: 'listening',
        message: 'Dein Zug! Listen first, then tap the mic and speak out loud.',
      }
    }
    if (currentStep.type === 'listen') {
      if (selectedOption !== null) {
        return selectedOption === currentStep.answer
          ? { mood: 'celebrating', message: 'Richtig gehört! Your German ear is sharpening fast.' }
          : { mood: 'encouraging', message: 'Kein Problem! Replay at 0.7× to catch every syllable.' }
      }
      return {
        mood: 'thinking',
        message: 'Hör gut zu! Listen closely and choose the matching meaning.',
      }
    }
    if (currentStep.type === 'mc') {
      if (selectedOption !== null) {
        return selectedOption === currentStep.answer
          ? { mood: 'celebrating', message: 'Genau richtig! Solid recall.' }
          : { mood: 'encouraging', message: 'Guter Versuch! Read the quick note below — you’ve got this.' }
      }
      return {
        mood: 'thinking',
        message: 'Kurz nachdenken — pick the best German match below.',
      }
    }
    // Sentence builder ('build')
    if (buildSubmitted) {
      const assembled = builtTokens.map((i) => shuffledBank[i]).join(' ')
      return assembled === currentStep.answer
        ? { mood: 'celebrating', message: 'Perfekte Wortstellung! Exact German word order.' }
        : { mood: 'encouraging', message: 'Fast richtig! Listen to the right order to lock in the rhythm.' }
    }
    return {
      mood: 'thinking',
      message: 'Bau den Satz! Tap the German tiles in order to build the sentence.',
    }
  })()

  const lessonCostume = lesson.level === 'B1' ? 'scholar' : 'default'

  // Completion Celebration View
  if (finished) {
    const totalEarned = lesson.xpReward + bonusXp
    return (
      <Card className="mx-auto max-w-xl border-success/40">
        <CardHeader className="items-center text-center">
          <TutorAvatar
            mood="celebrating"
            costume={lessonCostume}
            size="lg"
            className="mb-1 justify-center"
          />
          <Badge variant="success">
            <Trophy className="size-3.5" />
            Lesson Complete!
          </Badge>
          <CardTitle className="pt-2 text-2xl">{lesson.title}</CardTitle>
          <CardDescription>
            Ausgezeichnet! Great consistency — another solid step toward speaking German fluently.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-background/60 p-4 text-center">
            <p className="text-xs text-muted-foreground">XP Earned</p>
            <p className="text-2xl font-bold text-primary">+{totalEarned} XP</p>
          </div>
          <div className="rounded-xl border border-border bg-background/60 p-4 text-center">
            <p className="text-xs text-muted-foreground">Best Combo</p>
            <p className="text-2xl font-bold text-warning">{combo}×</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 sm:flex-row sm:justify-between">
          <Button variant="outline" onClick={closeLesson} className="w-full sm:w-auto">
            Back to Roadmap
          </Button>
          {nextLessonInPath && (
            <Button
              onClick={() => startLesson(nextLessonInPath.id)}
              className="w-full sm:w-auto"
            >
              Next: {nextLessonInPath.title}
              <ArrowRight className="size-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Top Lesson Progress Header */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={closeLesson}>
            <ArrowLeft className="size-4" />
            Exit
          </Button>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              {lesson.level} · {parentModule?.weekLabel} · Step {stepIdx + 1} of {totalSteps}
            </p>
            <p className="text-sm font-semibold">{lesson.title}</p>
          </div>
          <Badge variant={combo >= 2 ? 'warning' : 'secondary'}>
            <Flame className="size-3.5" />
            {combo}×
          </Badge>
        </div>
        <Progress value={progressPct} />
      </div>

      {/* 50/50 desktop split (sticky face-to-face companion stage + lesson controls); compact top strip on mobile */}
      <div className="space-y-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8 lg:space-y-0">
        <div className="lg:sticky lg:top-24">
          <TutorAvatar
            mood={avatarState.mood}
            costume={lessonCostume}
            message={avatarState.message}
            size="xl"
            responsiveStage
          />
        </div>

        {/* Step Card */}
        <Card className="min-w-0">
        {currentStep.type === 'bit' && (
          <>
            <CardHeader>
              <Badge variant="default" className="w-fit">
                <Lightbulb className="size-3" />
                Quick Bit (30 sec)
              </Badge>
              <CardTitle className="pt-1 text-xl">{currentStep.title}</CardTitle>
              <CardDescription className="text-sm leading-relaxed text-foreground/85">
                {currentStep.explanation}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm">
                <span className="font-semibold text-primary">Memory Shortcut: </span>
                <span>{currentStep.tip}</span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Tap to listen &amp; repeat
                </p>
                {currentStep.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{ex.de}</p>
                      <p className="text-xs text-muted-foreground">
                        {ex.en} · <span className="text-primary/90">{ex.phonetic}</span>
                      </p>
                    </div>
                    <GermanAudioButtons text={ex.de} compact />
                  </div>
                ))}
              </div>
            </CardContent>
          </>
        )}

        {currentStep.type === 'speak' && (
          <>
            <CardHeader>
              <Badge variant="default" className="w-fit">
                <Sparkles className="size-3" />
                Speak Out Loud
              </Badge>
              <CardTitle className="pt-1 text-lg">{currentStep.prompt}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 rounded-xl border border-border bg-background/70 p-5">
                <p className="font-editorial text-3xl font-normal leading-snug text-foreground">
                  {currentStep.german}
                </p>
                <p className="text-sm text-muted-foreground">{currentStep.english}</p>
                <p className="text-xs font-medium text-primary">{currentStep.phonetic}</p>
                <div className="pt-2">
                  <GermanAudioButtons
                    text={currentStep.german}
                    autoPlay
                    slowDefault={slowDefault}
                  />
                </div>
              </div>

              {currentStep.coachTip && (
                <p className="rounded-lg bg-secondary/60 px-3.5 py-2.5 text-xs text-muted-foreground">
                  <strong className="text-foreground">Pronunciation tip:</strong>{' '}
                  {currentStep.coachTip}
                </p>
              )}

              <Separator />

              <SpeakRecorder
                targetGerman={currentStep.german}
                onEvaluated={handleSpeakEvaluated}
                resetKey={`${lesson.id}-${stepIdx}`}
              />
            </CardContent>
          </>
        )}

        {currentStep.type === 'listen' && (
          <>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                Ear Training
              </Badge>
              <CardTitle className="pt-1 text-lg">Listen and choose the meaning</CardTitle>
              <CardDescription>
                Replay at 0.7× speed anytime to catch every syllable.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-start gap-2 rounded-xl border border-border bg-background/70 p-4">
                <GermanAudioButtons
                  text={currentStep.german}
                  autoPlay
                  slowDefault={slowDefault}
                />
                {selectedOption !== null && (
                  <p className="text-sm font-medium text-primary">
                    &ldquo;{currentStep.german}&rdquo;{' '}
                    <span className="text-xs text-muted-foreground">({currentStep.phonetic})</span>
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                {currentStep.options.map((option) => {
                  const isPicked = selectedOption === option
                  const isCorrect = option === currentStep.answer
                  const showResult = selectedOption !== null
                  return (
                    <Button
                      key={option}
                      type="button"
                      variant="outline"
                      className={cn(
                        'h-auto justify-between px-4 py-3 text-left font-normal whitespace-normal',
                        showResult && isCorrect && 'border-success bg-success/15 text-success',
                        showResult && isPicked && !isCorrect && 'border-destructive bg-destructive/15 text-destructive',
                      )}
                      onClick={() => handleOptionPick(option, currentStep.answer)}
                    >
                      <span>{option}</span>
                      {showResult && isCorrect && <CheckCircle2 className="size-4 shrink-0" />}
                      {showResult && isPicked && !isCorrect && <XCircle className="size-4 shrink-0" />}
                    </Button>
                  )
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm">
                  {currentStep.explanation}
                </div>
              )}
            </CardContent>
          </>
        )}

        {currentStep.type === 'mc' && (
          <>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                Quick Recall
              </Badge>
              <CardTitle className="pt-1 text-lg">{currentStep.prompt}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentStep.germanAudio && (
                <GermanAudioButtons text={currentStep.germanAudio} slowDefault={slowDefault} />
              )}

              <div className="grid gap-2">
                {currentStep.options.map((option) => {
                  const isPicked = selectedOption === option
                  const isCorrect = option === currentStep.answer
                  const showResult = selectedOption !== null
                  return (
                    <Button
                      key={option}
                      type="button"
                      variant="outline"
                      className={cn(
                        'h-auto justify-between px-4 py-3 text-left font-normal whitespace-normal',
                        showResult && isCorrect && 'border-success bg-success/15 text-success',
                        showResult && isPicked && !isCorrect && 'border-destructive bg-destructive/15 text-destructive',
                      )}
                      onClick={() => handleOptionPick(option, currentStep.answer)}
                    >
                      <span>{option}</span>
                      {showResult && isCorrect && <CheckCircle2 className="size-4 shrink-0" />}
                      {showResult && isPicked && !isCorrect && <XCircle className="size-4 shrink-0" />}
                    </Button>
                  )
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm">
                  {currentStep.explanation}
                </div>
              )}
            </CardContent>
          </>
        )}

        {currentStep.type === 'build' && (
          <>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                Sentence Builder
              </Badge>
              <CardTitle className="pt-1 text-lg">{currentStep.prompt}</CardTitle>
              <CardDescription>&ldquo;{currentStep.english}&rdquo;</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Constructed sentence dropzone */}
              <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-xl border border-dashed border-border bg-background/60 p-3">
                {builtTokens.length === 0 ? (
                  <span className="text-sm text-muted-foreground">
                    Tap the German words below in order…
                  </span>
                ) : (
                  builtTokens.map((bankIndex, pos) => (
                    <Button
                      key={`${bankIndex}-${pos}`}
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={buildSubmitted}
                      onClick={() =>
                        setBuiltTokens((prev) => prev.filter((_, idx) => idx !== pos))
                      }
                    >
                      {shuffledBank[bankIndex]}
                    </Button>
                  ))
                )}
              </div>

              {/* Word tile bank */}
              <div className="flex flex-wrap gap-2">
                {shuffledBank.map((token, idx) => {
                  const used = builtTokens.includes(idx)
                  return (
                    <Button
                      key={`${token}-${idx}`}
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={used || buildSubmitted}
                      className={cn(used && 'opacity-30')}
                      onClick={() => setBuiltTokens((prev) => [...prev, idx])}
                    >
                      {token}
                    </Button>
                  )
                })}
              </div>

              {!buildSubmitted ? (
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    disabled={builtTokens.length !== shuffledBank.length}
                    onClick={handleBuildCheck}
                  >
                    Check Sentence
                  </Button>
                  {builtTokens.length > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setBuiltTokens([])}
                    >
                      <RotateCcw className="size-3.5" />
                      Clear
                    </Button>
                  )}
                </div>
              ) : (
                (() => {
                  const assembled = builtTokens.map((i) => shuffledBank[i]).join(' ')
                  const isCorrect = assembled === currentStep.answer
                  return (
                    <div
                      className={cn(
                        'space-y-2 rounded-xl border p-4 text-sm',
                        isCorrect
                          ? 'border-success/40 bg-success/10'
                          : 'border-destructive/40 bg-destructive/10',
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">
                          {isCorrect ? 'Richtig! Exact word order.' : `Correct order: ${currentStep.answer}`}
                        </span>
                        <GermanAudioButtons text={currentStep.answer} compact />
                      </div>
                      <p className="text-foreground/85">{currentStep.explanation}</p>
                    </div>
                  )
                })()
              )}
            </CardContent>
          </>
        )}

        <CardFooter className="justify-end border-t border-border pt-4">
          <Button size="lg" disabled={!canContinue} onClick={() => void handleNext()}>
            {stepIdx + 1 < totalSteps ? 'Continue' : 'Finish Lesson'}
            <ArrowRight className="size-4" />
          </Button>
        </CardFooter>
      </Card>
      </div>
    </div>
  )
}
