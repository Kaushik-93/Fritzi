import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  GraduationCap,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react'
import { ALL_GRAMMAR_SRS_CARDS } from '@/curriculum/curriculum'
import { ALL_SCENARIO_VOCAB_CARDS } from '@/curriculum/dialogues'
import { VOCAB_BANK, type Cefr } from '@/lessons/vocab'
import { useAppStore } from '@/state/store'
import { GermanAudioButtons, SpeakRecorder } from '@/components/SpeechControls'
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
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { speakGerman, stopSpeaking } from '@/lib/speech'

interface UnifiedSrsCard {
  id: string
  kind: 'grammar' | 'vocab' | 'scenario'
  level: Cefr
  title: string
  german: string
  english: string
  extraNote: string | null
}

/**
 * Strict Spaced Repetition Hub (SM-2):
 *  - ONLY quizzes grammar patterns and vocabulary the learner has ALREADY studied
 *    (enrolled automatically when completing lessons, or explicitly added from the Goethe Dictionary).
 *  - Empty by default until the learner studies their first lesson or adds a word.
 */
export function VocabScreen() {
  const reviewMap = useAppStore((s) => s.reviewMap)
  const slowDefault = useAppStore((s) => s.profile.slowAudioDefault)
  const reviewSrsCard = useAppStore((s) => s.reviewSrsCard)
  const enrollCardForReview = useAppStore((s) => s.enrollCardForReview)
  const recordSpokenDrill = useAppStore((s) => s.recordSpokenDrill)
  const setTab = useAppStore((s) => s.setTab)

  const [activeSubTab, setActiveSubTab] = useState<'review' | 'browse'>('review')
  const [levelFilter, setLevelFilter] = useState<'ALL' | Cefr>('ALL')
  const [search, setSearch] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [showMicOnCard, setShowMicOnCard] = useState(false)
  const [practiceEarly, setPracticeEarly] = useState(false)
  const [reviewedInSession, setReviewedInSession] = useState(0)

  const allUnifiedCards = useMemo<UnifiedSrsCard[]>(() => {
    const grammarCards: UnifiedSrsCard[] = ALL_GRAMMAR_SRS_CARDS.map((g) => ({
      id: g.id,
      kind: 'grammar',
      level: g.level,
      title: g.topic,
      german: g.german,
      english: g.english,
      extraNote: g.ruleNote,
    }))
    const scenarioCards: UnifiedSrsCard[] = ALL_SCENARIO_VOCAB_CARDS.map((s) => ({
      id: s.id,
      kind: 'scenario',
      level: s.level,
      title: s.missionTitle,
      german: s.german,
      english: s.english,
      extraNote: s.example,
    }))
    const vocabCards: UnifiedSrsCard[] = VOCAB_BANK.map((v) => ({
      id: v.id,
      kind: 'vocab',
      level: v.level,
      title: `Goethe ${v.level} Vocab`,
      german: v.german,
      english: v.english,
      extraNote: v.example,
    }))
    return [...grammarCards, ...scenarioCards, ...vocabCards]
  }, [])

  // Strictly filter to cards the learner has ALREADY studied (present in reviewMap)
  const studiedCards = useMemo<UnifiedSrsCard[]>(() => {
    return allUnifiedCards.filter((c) => {
      if (!reviewMap[c.id]) return false
      if (levelFilter !== 'ALL' && c.level !== levelFilter) return false
      return true
    })
  }, [allUnifiedCards, levelFilter, reviewMap])

  const dueStudiedCards = useMemo<UnifiedSrsCard[]>(() => {
    const now = Date.now()
    return studiedCards
      .filter((c) => reviewMap[c.id].dueDate <= now)
      .sort((a, b) => reviewMap[a.id].dueDate - reviewMap[b.id].dueDate)
  }, [studiedCards, reviewMap])

  const activeQueue = practiceEarly
    ? [...studiedCards].sort((a, b) => reviewMap[a.id].dueDate - reviewMap[b.id].dueDate)
    : dueStudiedCards

  const activeCard = activeQueue[0]

  const filteredBrowse = useMemo(() => {
    const q = search.trim().toLowerCase()
    const pool =
      levelFilter === 'ALL' ? VOCAB_BANK : VOCAB_BANK.filter((c) => c.level === levelFilter)
    if (!q) return pool.slice(0, 60)
    return pool
      .filter(
        (c) =>
          c.german.toLowerCase().includes(q) ||
          c.english.toLowerCase().includes(q) ||
          (c.example && c.example.toLowerCase().includes(q)),
      )
      .slice(0, 60)
  }, [levelFilter, search])

  const handleGrade = useCallback(
    async (correct: boolean) => {
      if (!activeCard) return
      stopSpeaking()
      await reviewSrsCard(activeCard.id, correct)
      setRevealed(false)
      setShowMicOnCard(false)
      setReviewedInSession((n) => n + 1)
    },
    [activeCard, reviewSrsCard],
  )

  /**
   * Keyboard shortcuts for frictionless daily SM-2 reviews:
   *  - Space: Reveal meaning & rule
   *  - 1: Again Soon (when revealed)
   *  - 2: Got It (when revealed)
   *  - R: Replay German audio
   * Safely ignored when typing in inputs/textareas, when modifiers are held,
   * when browsing the dictionary tab, or while a modal dialog is open.
   */
  useEffect(() => {
    if (activeSubTab !== 'review' || !activeCard) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return

      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      if (document.querySelector('[role="dialog"]')) return

      if (e.code === 'Space' && !revealed) {
        e.preventDefault()
        setRevealed(true)
      } else if (e.key === '1' && revealed) {
        e.preventDefault()
        void handleGrade(false)
      } else if (e.key === '2' && revealed) {
        e.preventDefault()
        void handleGrade(true)
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        const audioText =
          activeCard.kind !== 'grammar' && activeCard.extraNote
            ? activeCard.extraNote
            : activeCard.german
        speakGerman(audioText, { slow: slowDefault })
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeCard, activeSubTab, handleGrade, revealed, slowDefault])

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-editorial text-3xl font-normal text-foreground">
            Smart Review (SM-2)
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Only reviews grammar and words you have already studied—never quizzes unseen material.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['ALL', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <Button
              key={lvl}
              size="sm"
              variant={levelFilter === lvl ? 'default' : 'outline'}
              onClick={() => {
                setLevelFilter(lvl)
                setRevealed(false)
              }}
            >
              {lvl}
            </Button>
          ))}
        </div>
      </div>

      <Tabs
        value={activeSubTab}
        onValueChange={(value) => setActiveSubTab(value === 'browse' ? 'browse' : 'review')}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="review">
            <Sparkles className="mr-1.5 size-4" />
            My Review Deck ({studiedCards.length})
          </TabsTrigger>
          <TabsTrigger value="browse">
            <BookOpen className="mr-1.5 size-4" />
            Goethe Dictionary ({VOCAB_BANK.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="review" className="pt-2">
          {studiedCards.length === 0 ? (
            /* Empty state when the learner has not studied any lessons or added any words yet */
            <Card className="mx-auto max-w-xl text-center">
              <CardHeader className="items-center space-y-2 p-8">
                <CardTitle className="font-editorial text-2xl font-normal">
                  Nothing to review yet
                </CardTitle>
                <CardDescription className="max-w-md text-sm leading-relaxed">
                  Your SM-2 deck stays empty until you study. Complete your first bite-sized lesson
                  on the Roadmap—or add words from the Goethe Dictionary—and they will appear here
                  automatically for spaced repetition.
                </CardDescription>
              </CardHeader>
              <CardFooter className="justify-center gap-3 pb-8">
                <Button onClick={() => setTab('roadmap')}>
                  Go to Roadmap
                  <ArrowRight className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          ) : !activeCard ? (
            /* All studied cards are caught up for today */
            <Card className="mx-auto max-w-xl text-center">
              <CardHeader className="items-center space-y-2 p-8">
                <CheckCircle2 className="size-8 text-success" />
                <CardTitle className="font-editorial text-2xl font-normal">
                  All caught up for today
                </CardTitle>
                <CardDescription className="max-w-md text-sm leading-relaxed">
                  You have {studiedCards.length} studied{' '}
                  {studiedCards.length === 1 ? 'card' : 'cards'} scheduled in SM-2. None are due
                  right now—great retention!
                </CardDescription>
              </CardHeader>
              <CardFooter className="justify-center gap-3 pb-8">
                <Button variant="outline" onClick={() => setPracticeEarly(true)}>
                  Practice Studied Cards Early
                </Button>
                <Button onClick={() => setTab('roadmap')}>
                  Next Lesson
                  <ArrowRight className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <Card className="mx-auto max-w-xl">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant={activeCard.kind === 'grammar' ? 'default' : 'outline'}>
                      {activeCard.kind === 'grammar' && <GraduationCap className="size-3" />}
                      {activeCard.kind === 'scenario' && <MessageSquare className="size-3" />}
                      {activeCard.kind === 'grammar'
                        ? 'Grammar SRS'
                        : activeCard.kind === 'scenario'
                          ? 'Scenario Vocab'
                          : `Goethe ${activeCard.level}`}
                    </Badge>
                    <Badge variant="secondary">{activeCard.level}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {reviewedInSession} reviewed · {activeQueue.length} in queue
                  </span>
                </div>
                <CardTitle className="font-editorial pt-3 text-3xl font-normal">
                  {activeCard.german}
                </CardTitle>
                {activeCard.kind !== 'grammar' && activeCard.extraNote && (
                  <CardDescription className="text-sm text-foreground/80">
                    &ldquo;{activeCard.extraNote}&rdquo;
                  </CardDescription>
                )}
                {activeCard.kind === 'grammar' && (
                  <CardDescription className="text-xs text-muted-foreground">
                    From lesson: {activeCard.title}
                  </CardDescription>
                )}
                {activeCard.kind === 'scenario' && (
                  <CardDescription className="text-xs text-muted-foreground">
                    From scenario: {activeCard.title}
                  </CardDescription>
                )}
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <GermanAudioButtons
                    text={
                      activeCard.kind !== 'grammar' && activeCard.extraNote
                        ? activeCard.extraNote
                        : activeCard.german
                    }
                    slowDefault={slowDefault}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowMicOnCard((v) => !v)}
                  >
                    {showMicOnCard ? 'Hide Mic' : 'Speak to Verify'}
                  </Button>
                </div>

                {showMicOnCard && (
                  <SpeakRecorder
                    targetGerman={
                      activeCard.kind !== 'grammar' && activeCard.extraNote
                        ? activeCard.extraNote
                        : activeCard.german
                    }
                    resetKey={activeCard.id}
                    onEvaluated={(res) => void recordSpokenDrill(res.score, 4)}
                  />
                )}

                {revealed ? (
                  <div className="space-y-2 rounded-xl border border-border bg-secondary/60 p-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Meaning
                    </p>
                    <p className="text-lg font-medium text-foreground">{activeCard.english}</p>
                    {activeCard.kind === 'grammar' && activeCard.extraNote && (
                      <p className="border-t border-border pt-2 text-xs leading-relaxed text-muted-foreground">
                        <strong className="text-foreground">Rule:</strong> {activeCard.extraNote}
                      </p>
                    )}
                  </div>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => setRevealed(true)}
                  >
                    <Eye className="size-4" />
                    Reveal Meaning &amp; Rule
                  </Button>
                )}
              </CardContent>

              {revealed && (
                <CardFooter className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                  <Button variant="outline" size="lg" onClick={() => void handleGrade(false)}>
                    <RotateCcw className="size-4" />
                    Again Soon
                  </Button>
                  <Button variant="success" size="lg" onClick={() => void handleGrade(true)}>
                    <CheckCircle2 className="size-4" />
                    Got It (+5 XP)
                  </Button>
                </CardFooter>
              )}
            </Card>
          )}

          {/* Subtle keyboard shortcut hint for rapid desktop SM-2 review */}
          {studiedCards.length > 0 && activeCard && (
            <p className="mx-auto mt-3 flex max-w-xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-muted-foreground">
              <span>
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                  Space
                </kbd>{' '}
                Reveal
              </span>
              <span>
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                  1
                </kbd>{' '}
                Again Soon
              </span>
              <span>
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                  2
                </kbd>{' '}
                Got It
              </span>
              <span>
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                  R
                </kbd>{' '}
                Replay Audio
              </span>
            </p>
          )}
        </TabsContent>

        <TabsContent value="browse" className="space-y-4 pt-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search German or English (e.g., obwohl, Bahnhof, sprechen)…"
              className="pl-9"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {filteredBrowse.map((card) => {
              const isEnrolled = Boolean(reviewMap[card.id])
              return (
                <Card key={card.id}>
                  <CardContent className="flex flex-col justify-between gap-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-medium text-foreground">{card.german}</span>
                          <Badge variant="secondary" className="text-[10px]">
                            {card.level}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{card.english}</p>
                        {card.example && (
                          <p className="text-xs italic text-muted-foreground">
                            &ldquo;{card.example}&rdquo;
                          </p>
                        )}
                      </div>
                      <GermanAudioButtons text={card.german} compact />
                    </div>

                    <div className="flex justify-end border-t border-border pt-2.5">
                      <Button
                        type="button"
                        size="sm"
                        variant={isEnrolled ? 'ghost' : 'outline'}
                        disabled={isEnrolled}
                        onClick={() => void enrollCardForReview(card.id)}
                      >
                        {isEnrolled ? (
                          <>
                            <Check className="size-3.5 text-success" />
                            In My Review Deck
                          </>
                        ) : (
                          <>
                            <Plus className="size-3.5" />
                            Add to Review
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          {filteredBrowse.length === 0 && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No matching words found for &ldquo;{search}&rdquo;.
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
