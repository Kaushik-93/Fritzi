import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Mic,
  Plus,
  RefreshCw,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { ROLE_PLAY_MISSIONS, SCENARIO_CATEGORIES } from '@/curriculum/dialogues'
import type { RolePlayMission, ScenarioCategory } from '@/curriculum/types'
import { VOCAB_BANK } from '@/lessons/vocab'
import { useAppStore } from '@/state/store'
import { GermanAudioButtons, SpeakRecorder } from '@/components/SpeechControls'
import { TutorAvatar, type TutorCostume, type TutorMood } from '@/components/TutorAvatar'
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { stopSpeaking, type SpeechEvaluation } from '@/lib/speech'
import { cn } from '@/lib/utils'

/**
 * Maps all 16 Role-Play mission IDs to Fritzi's 6 expressive 2D Duolingo-style cast costumes.
 */
function getMissionCostume(missionId: string): TutorCostume {
  switch (missionId) {
    case 'rp-cafe':
    case 'rp-bakery':
    case 'rp-restaurant':
      return 'barista'
    case 'rp-doctor':
    case 'rp-pharmacy':
      return 'doctor'
    case 'rp-interview':
    case 'rp-buergeramt':
    case 'rp-apartment':
      return 'interview'
    case 'rp-directions':
    case 'rp-hotel':
    case 'rp-train-ticket':
      return 'traveler'
    case 'rp-b1-opinion':
    case 'rp-weekend':
      return 'scholar'
    case 'rp-supermarket':
    case 'rp-clothing':
    case 'rp-neighbor':
    default:
      return 'default'
  }
}

/**
 * Interactive turn-by-turn German Role-Play Mission runner (100% zero-LLM).
 * Includes a collapsible Scenario Vocabulary Warm-Up linked directly to SM-2 spaced repetition.
 */
function RolePlayRunner({
  mission,
  onExit,
}: {
  mission: RolePlayMission
  onExit: () => void
}) {
  const slowDefault = useAppStore((s) => s.profile.slowAudioDefault)
  const reviewMap = useAppStore((s) => s.reviewMap)
  const completeMission = useAppStore((s) => s.completeMission)
  const recordSpokenDrill = useAppStore((s) => s.recordSpokenDrill)
  const enrollCardForReview = useAppStore((s) => s.enrollCardForReview)

  const [turnIdx, setTurnIdx] = useState(0)
  const [turnSpoken, setTurnSpoken] = useState(false)
  const [turnEval, setTurnEval] = useState<SpeechEvaluation | null>(null)
  const [done, setDone] = useState(false)
  const [vocabOpen, setVocabOpen] = useState(false)

  const enrolledVocabCount = mission.vocab.filter((v) => Boolean(reviewMap[v.id])).length

  const currentTurn = mission.turns[turnIdx]
  const visibleTurns = mission.turns.slice(0, turnIdx + 1)
  const progressPct = done ? 100 : Math.round(((turnIdx + 1) / mission.turns.length) * 100)

  const canAdvance = currentTurn.speaker === 'partner' || turnSpoken

  const handleEvaluated = (result: SpeechEvaluation) => {
    setTurnSpoken(true)
    setTurnEval(result)
    void recordSpokenDrill(result.score, 5)
  }

  const handleNextTurn = async () => {
    stopSpeaking()
    if (turnIdx + 1 < mission.turns.length) {
      setTurnIdx((i) => i + 1)
      setTurnSpoken(false)
      setTurnEval(null)
    } else {
      await completeMission(mission.id, mission.xpReward)
      setDone(true)
    }
  }

  // Derive live Role-Play partner avatar mood & coaching cue (lip-syncs automatically on partner TTS)
  const partnerMood: TutorMood = (() => {
    if (currentTurn.speaker === 'partner') return turnIdx === 0 ? 'waving' : 'idle'
    if (turnEval) return turnEval.passed ? 'celebrating' : 'encouraging'
    return 'listening'
  })()

  const partnerMessage = (() => {
    if (currentTurn.speaker === 'partner') {
      return `Listen to ${mission.partnerName}’s German line, then tap Next Turn to reply.`
    }
    if (turnEval) {
      return turnEval.passed
        ? 'Sehr gut! Natural German reply — ready for the next turn.'
        : 'Guter Versuch! Replay the phrase at 0.7× if you want another take.'
    }
    return 'Du bist dran! Speak your reply aloud when you’re ready.'
  })()

  const partnerCostume = getMissionCostume(mission.id)

  if (done) {
    return (
      <Card className="mx-auto max-w-xl border-success/40">
        <CardHeader className="items-center text-center">
          <TutorAvatar
            mood="celebrating"
            costume={partnerCostume}
            size="lg"
            label={mission.partnerName}
            className="mb-1 justify-center"
          />
          <Badge variant="success">
            <Trophy className="size-3.5" />
            Speaking Mission Complete!
          </Badge>
          <CardTitle className="pt-2 text-2xl">{mission.title}</CardTitle>
          <CardDescription>
            You handled every turn with {mission.partnerName} (+{mission.xpReward} XP). All{' '}
            {mission.vocab.length} scenario vocabulary cards have been added to your SM-2 Review
            Deck.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-center gap-3">
          <Button variant="outline" onClick={onExit}>
            All Missions
          </Button>
          <Button
            onClick={() => {
              setTurnIdx(0)
              setTurnSpoken(false)
              setTurnEval(null)
              setDone(false)
            }}
          >
            Practice Again
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              stopSpeaking()
              onExit()
            }}
          >
            <ArrowLeft className="size-4" />
            Missions
          </Button>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">{mission.setting}</p>
            <p className="text-sm font-semibold">{mission.title}</p>
          </div>
          <Badge variant="outline">{mission.level}</Badge>
        </div>
        <Progress value={progressPct} />
      </div>

      {/* 50/50 desktop split (sticky face-to-face partner stage + dialogue/controls); compact top strip on mobile */}
      <div className="space-y-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8 lg:space-y-0">
        <div className="lg:sticky lg:top-24">
          <TutorAvatar
            mood={partnerMood}
            costume={partnerCostume}
            label={`${mission.partnerName} · ${mission.partnerRole}`}
            message={partnerMessage}
            size="xl"
            responsiveStage
          />
        </div>

        <div className="min-w-0 space-y-4">
          {/* Collapsible Scenario Vocabulary Warm-Up linked to SM-2 Review */}
          {mission.vocab.length > 0 && (
            <Card>
              <CardHeader className="p-3.5">
                <Button
                  type="button"
                  variant="ghost"
                  className="h-auto w-full justify-between px-1 py-0.5 text-left"
                  onClick={() => setVocabOpen((open) => !open)}
                  aria-expanded={vocabOpen}
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <BookOpen className="size-4 text-primary" />
                    <span className="text-sm font-semibold">
                      Scenario Vocabulary ({mission.vocab.length} key words)
                    </span>
                    <Badge variant={enrolledVocabCount === mission.vocab.length ? 'success' : 'secondary'}>
                      {enrolledVocabCount}/{mission.vocab.length} in Review
                    </Badge>
                  </span>
                  {vocabOpen ? (
                    <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                  )}
                </Button>
              </CardHeader>

              {vocabOpen && (
                <CardContent className="space-y-2.5 border-t border-border p-3.5 pt-3">
                  {mission.vocab.map((item) => {
                    const isEnrolled = Boolean(reviewMap[item.id])
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-2 rounded-xl border border-border bg-background/60 p-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-sm font-semibold text-foreground">
                              {item.german}
                            </span>
                            <span className="text-xs text-muted-foreground">{item.english}</span>
                          </div>
                          <p className="text-[11px] font-medium text-primary/90">{item.phonetic}</p>
                          <p className="text-xs text-muted-foreground italic">{item.example}</p>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          <GermanAudioButtons text={item.german} compact />
                          <Button
                            type="button"
                            size="sm"
                            variant={isEnrolled ? 'secondary' : 'outline'}
                            disabled={isEnrolled}
                            onClick={() => void enrollCardForReview(item.id)}
                          >
                            {isEnrolled ? (
                              <>
                                <CheckCircle2 className="size-3.5 text-success" />
                                In Review
                              </>
                            ) : (
                              <>
                                <Plus className="size-3.5" />
                                Add to Review
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              )}
            </Card>
          )}

          {/* Conversation transcript so far */}
          <div className="space-y-3">
        {visibleTurns.map((turn, idx) => {
          const isCurrent = idx === turnIdx
          const isPartner = turn.speaker === 'partner'
          return (
            <div
              key={idx}
              className={cn(
                'flex flex-col',
                isPartner ? 'items-start' : 'items-end',
              )}
            >
              <div
                className={cn(
                  'max-w-[90%] space-y-1.5 rounded-2xl border p-4',
                  isPartner
                    ? 'border-border bg-card text-foreground'
                    : 'border-primary/40 bg-primary/10 text-foreground',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {isPartner ? `${mission.partnerName} (${mission.partnerRole})` : 'Your Turn'}
                  </span>
                  <GermanAudioButtons
                    text={turn.german}
                    compact
                    autoPlay={isCurrent && isPartner}
                    slowDefault={slowDefault}
                  />
                </div>
                <p className="text-base font-semibold">{turn.german}</p>
                <p className="text-xs text-muted-foreground">{turn.english}</p>
                <p className="text-xs text-primary/90">{turn.phonetic}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Active Speaking Prompt when it's the learner's turn */}
      <Card>
        <CardContent className="space-y-4 p-5">
          {currentTurn.speaker === 'you' ? (
            <>
              {currentTurn.hint && (
                <p className="rounded-lg bg-secondary/60 px-3.5 py-2 text-xs text-muted-foreground">
                  <strong className="text-foreground">Tip:</strong> {currentTurn.hint}
                </p>
              )}
              <SpeakRecorder
                targetGerman={currentTurn.german}
                onEvaluated={handleEvaluated}
                resetKey={`${mission.id}-${turnIdx}`}
              />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Listen to {mission.partnerName}, then continue to deliver your reply.
            </p>
          )}
        </CardContent>
        <CardFooter className="justify-end border-t border-border pt-4">
          <Button disabled={!canAdvance} onClick={() => void handleNextTurn()}>
            {turnIdx + 1 < mission.turns.length ? 'Next Turn' : 'Finish Mission'}
            <ArrowRight className="size-4" />
          </Button>
        </CardFooter>
      </Card>
        </div>
      </div>
    </div>
  )
}

/**
 * Speaking Studio combining scripted Role-Play Missions and an infinite
 * Shadowing Trainer drawn from open-source Goethe A1/A2 example sentences.
 */
export function SpeakScreen() {
  const profile = useAppStore((s) => s.profile)
  const activeMissionId = useAppStore((s) => s.activeMissionId)
  const startMission = useAppStore((s) => s.startMission)
  const closeMission = useAppStore((s) => s.closeMission)
  const recordSpokenDrill = useAppStore((s) => s.recordSpokenDrill)

  const shadowPool = useMemo(
    () => VOCAB_BANK.filter((c) => (c.level === 'A1' || c.level === 'A2') && c.example),
    [],
  )
  const [shadowIdx, setShadowIdx] = useState(() => Math.floor(Math.random() * Math.max(1, shadowPool.length)))
  const [shadowEval, setShadowEval] = useState<SpeechEvaluation | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<'All' | ScenarioCategory>('All')

  const filteredMissions = useMemo(
    () =>
      selectedCategory === 'All'
        ? ROLE_PLAY_MISSIONS
        : ROLE_PLAY_MISSIONS.filter((m) => m.category === selectedCategory),
    [selectedCategory],
  )

  const activeMission = ROLE_PLAY_MISSIONS.find((m) => m.id === activeMissionId)
  if (activeMission) {
    return <RolePlayRunner mission={activeMission} onExit={closeMission} />
  }

  const completedSet = new Set(profile.completedMissionIds)
  const currentShadow = shadowPool[shadowIdx % shadowPool.length]

  const pickNextShadow = () => {
    stopSpeaking()
    setShadowEval(null)
    setShadowIdx(Math.floor(Math.random() * shadowPool.length))
  }

  const shadowAvatarMood: TutorMood = shadowEval
    ? shadowEval.passed
      ? 'celebrating'
      : 'encouraging'
    : 'listening'

  const shadowAvatarMessage = shadowEval
    ? shadowEval.passed
      ? 'Ausgezeichnet! Crisp rhythm — ready for the next German sentence?'
      : 'Fast geschafft! Shadow the 0.7× audio once and give it another go.'
    : 'Listen to my rhythm first, then shadow the sentence out loud.'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Speaking Studio</h1>
        <p className="text-sm text-muted-foreground">
          Build real speaking muscle with zero LLM: practice real-life dialogues and daily
          listen-and-repeat shadowing.
        </p>
      </div>

      <Tabs defaultValue="missions">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="missions">
            <MessageCircle className="mr-1.5 size-4" />
            Role-Play Missions ({ROLE_PLAY_MISSIONS.length})
          </TabsTrigger>
          <TabsTrigger value="shadowing">
            <Mic className="mr-1.5 size-4" />
            Shadowing Trainer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="missions" className="space-y-4">
          <TutorAvatar
            mood="waving"
            size="sm"
            label="Fritzi · Speaking Coach"
            message="Hallo! Pick a real-life German dialogue below — I’ll voice each partner line aloud with you."
          />

          {/* Minimalist Category Filter Pills (wraps cleanly on mobile with zero overflow) */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter scenarios by category">
            <Button
              type="button"
              size="sm"
              variant={selectedCategory === 'All' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('All')}
            >
              All ({ROLE_PLAY_MISSIONS.length})
            </Button>
            {SCENARIO_CATEGORIES.map((category) => {
              const count = ROLE_PLAY_MISSIONS.filter((m) => m.category === category).length
              return (
                <Button
                  key={category}
                  type="button"
                  size="sm"
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category} ({count})
                </Button>
              )
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
          {filteredMissions.map((mission) => {
            const isDone = completedSet.has(mission.id)
            return (
              <Card key={mission.id} className={cn(isDone && 'border-success/40')}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline">CEFR {mission.level}</Badge>
                      <Badge variant="secondary">{mission.category}</Badge>
                    </div>
                    {isDone ? (
                      <Badge variant="success">
                        <CheckCircle2 className="size-3" />
                        Done
                      </Badge>
                    ) : (
                      <Badge variant="default">+{mission.xpReward} XP</Badge>
                    )}
                  </div>
                  <CardTitle className="pt-1">{mission.title}</CardTitle>
                  <CardDescription>{mission.setting}</CardDescription>
                </CardHeader>
                <CardFooter className="justify-between gap-2">
                  <span className="text-xs text-muted-foreground">
                    {mission.turns.length} turns · {mission.vocab.length} words · {mission.partnerName}
                  </span>
                  <Button
                    size="sm"
                    variant={isDone ? 'outline' : 'default'}
                    onClick={() => startMission(mission.id)}
                  >
                    {isDone ? 'Replay' : 'Start Role-Play'}
                    <ArrowRight className="size-3.5" />
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
          </div>
        </TabsContent>

        <TabsContent value="shadowing">
          {currentShadow && currentShadow.example && (
            <div className="mx-auto max-w-5xl space-y-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8 lg:space-y-0">
              <div className="lg:sticky lg:top-24">
                <TutorAvatar
                  mood={shadowAvatarMood}
                  costume="scholar"
                  size="xl"
                  responsiveStage
                  label="Fritzi · Shadowing Coach"
                  message={shadowAvatarMessage}
                />
              </div>

              <Card className="min-w-0">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="default">
                      <Sparkles className="size-3" />
                      Goethe {currentShadow.level} Shadowing
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={pickNextShadow}>
                      <RefreshCw className="size-3.5" />
                      New Phrase
                    </Button>
                  </div>
                  <CardTitle className="pt-2 text-2xl">{currentShadow.example}</CardTitle>
                  <CardDescription>
                    Focus word: <strong className="text-foreground">{currentShadow.german}</strong> —{' '}
                    {currentShadow.english}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <GermanAudioButtons
                    text={currentShadow.example}
                    slowDefault={profile.slowAudioDefault}
                  />
                  <SpeakRecorder
                    targetGerman={currentShadow.example}
                    resetKey={currentShadow.id}
                    onEvaluated={(res) => {
                      setShadowEval(res)
                      void recordSpokenDrill(res.score, 8)
                    }}
                  />
                </CardContent>
                <CardFooter className="justify-end border-t border-border pt-4">
                  <Button variant="secondary" onClick={pickNextShadow}>
                    Next Sentence
                    <ArrowRight className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
