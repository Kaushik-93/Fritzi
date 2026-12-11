import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Flag,
  MessageCircle,
  Mic,
  Play,
  Repeat,
  Trophy,
} from 'lucide-react'
import {
  ALL_LESSONS,
  CURRICULUM_MODULES,
  ROADMAP_PHASES,
} from '@/curriculum/curriculum'
import type { CefrLevel, MicroLesson } from '@/curriculum/types'
import { useAppStore } from '@/state/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

/**
 * Exact geometry constants for the continuous SVG stepping-stone river.
 * Every node sits at a deterministic (x, y) coordinate so the SVG path
 * always connects exact stone center to exact stone center on mobile & desktop.
 */
const PATH_WIDTH = 320
const CENTER_X = PATH_WIDTH / 2
const TOP_PAD = 60
const ROW_STEP = 136
const WINDING_OFFSETS = [0, -68, -42, 42, 68, 0]

function getStoneX(index: number): number {
  return CENTER_X + WINDING_OFFSETS[index % WINDING_OFFSETS.length]
}

/**
 * Minimalist Editorial Duolingo-style Visual Stepping-Stone Roadmap.
 * Features a mathematically aligned continuous SVG trail connecting every lesson
 * stone to its Unit Milestone Trophy, plus IndexedDB-persisted starting level.
 */
export function RoadmapScreen() {
  const profile = useAppStore((s) => s.profile)
  const startLesson = useAppStore((s) => s.startLesson)
  const setTab = useAppStore((s) => s.setTab)
  const updateSettings = useAppStore((s) => s.updateSettings)

  const completedSet = useMemo(
    () => new Set(profile.completedLessonIds),
    [profile.completedLessonIds],
  )

  const [selectedPhase, setSelectedPhase] = useState<CefrLevel>(profile.startingLevel)
  const [previewLesson, setPreviewLesson] = useState<MicroLesson | null>(null)

  useEffect(() => {
    setSelectedPhase(profile.startingLevel)
  }, [profile.startingLevel])

  const levelOrder: Record<CefrLevel, number> = { A1: 0, A2: 1, B1: 2 }
  const nextLesson = useMemo(() => {
    const fromStart = ALL_LESSONS.filter(
      (l) => levelOrder[l.level] >= levelOrder[profile.startingLevel],
    )
    return fromStart.find((l) => !completedSet.has(l.id)) ?? fromStart[0] ?? ALL_LESSONS[0]
  }, [completedSet, profile.startingLevel])

  const dailyPct = Math.min(
    100,
    Math.round((profile.todayXp / Math.max(1, profile.dailyXpGoal)) * 100),
  )

  const dailyBlocks = [
    {
      id: 'srs',
      label: 'SM-2 Review',
      meta: `${Math.min(10, profile.todayReviewsCount)}/10`,
      done: profile.todayReviewsCount >= 10,
      icon: Repeat,
      onClick: () => setTab('vocab'),
    },
    {
      id: 'lessons',
      label: 'Grammar',
      meta: `${Math.min(2, profile.todayLessonsCount)}/2`,
      done: profile.todayLessonsCount >= 2,
      icon: BookOpen,
      onClick: () => startLesson(nextLesson.id),
    },
    {
      id: 'speak',
      label: 'Speak Daily',
      meta: `${Math.min(5, profile.todaySpokenCount)}/5`,
      done: profile.todaySpokenCount >= 5,
      icon: Mic,
      onClick: () => setTab('speak'),
    },
    {
      id: 'mission',
      label: 'Role-Play',
      meta: `${Math.min(1, profile.todayMissionsCount)}/1`,
      done: profile.todayMissionsCount >= 1,
      icon: MessageCircle,
      onClick: () => setTab('speak'),
    },
  ]

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Minimalist Daily 1-Hour Habit Strip */}
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                Daily 1-Hour Habit · {profile.todayXp} / {profile.dailyXpGoal} XP
              </p>
              <h1 className="font-editorial mt-0.5 text-2xl font-normal text-foreground">
                Your German Path
              </h1>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{profile.streak}d streak</span>
              <span>·</span>
              <Button size="sm" onClick={() => startLesson(nextLesson.id)}>
                <Play className="size-3.5 fill-current" />
                {completedSet.size === 0 ? 'Start First Lesson' : 'Continue'}
              </Button>
            </div>
          </div>

          <Progress
            value={dailyPct}
            indicatorClassName={dailyPct >= 100 ? 'bg-success' : 'bg-primary'}
          />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {dailyBlocks.map((b) => {
              const Icon = b.icon
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={b.onClick}
                  className={cn(
                    'flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer',
                    b.done
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-border bg-background hover:bg-secondary',
                  )}
                >
                  <span className="flex items-center gap-1.5 font-medium">
                    <Icon className="size-3.5" />
                    {b.label}
                  </span>
                  <span className="opacity-75">{b.done ? '✓' : b.meta}</span>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Level Switcher + Continuous SVG Stepping-Stone River */}
      <Tabs
        value={selectedPhase}
        onValueChange={(val) => setSelectedPhase(val as CefrLevel)}
        className="space-y-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <TabsList className="grid w-full grid-cols-3 sm:w-72">
            {ROADMAP_PHASES.map((phase) => (
              <TabsTrigger key={phase.level} value={phase.level}>
                {phase.level}
              </TabsTrigger>
            ))}
          </TabsList>

          {profile.startingLevel !== selectedPhase && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground"
              onClick={() => void updateSettings({ startingLevel: selectedPhase })}
            >
              Set {selectedPhase} as my starting level
            </Button>
          )}
        </div>

        {ROADMAP_PHASES.map((phase) => {
          const modules = CURRICULUM_MODULES.filter((m) => m.level === phase.level)
          let globalNodeIndex = 0

          return (
            <TabsContent key={phase.level} value={phase.level} className="space-y-10">
              {/* Calm Editorial Phase Header */}
              <div className="border-y border-border py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-editorial text-2xl font-normal text-foreground">
                    {phase.label} · {phase.duration}
                  </h2>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">
                    {phase.weeks}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{phase.focus}</p>
              </div>

              {/* Units with Exact Center-to-Center SVG Winding Trail */}
              <div className="space-y-12 pb-8">
                {modules.map((mod, modIdx) => {
                  const modDone = mod.lessons.every((l) => completedSet.has(l.id))

                  // Compute deterministic (x, y) centers for every lesson stone + unit trophy
                  const points: Array<{
                    x: number
                    y: number
                    done: boolean
                    lesson?: MicroLesson
                    isTrophy?: boolean
                    lessonNumber?: number
                  }> = mod.lessons.map((lesson, idx) => {
                    const gIdx = globalNodeIndex++
                    return {
                      x: getStoneX(gIdx),
                      y: TOP_PAD + idx * ROW_STEP,
                      done: completedSet.has(lesson.id),
                      lesson,
                      lessonNumber: idx + 1,
                    }
                  })

                  const trophyPoint: {
                    x: number
                    y: number
                    done: boolean
                    lesson?: MicroLesson
                    isTrophy?: boolean
                    lessonNumber?: number
                  } = {
                    x: CENTER_X,
                    y: TOP_PAD + mod.lessons.length * ROW_STEP,
                    done: modDone,
                    isTrophy: true,
                  }
                  const allPoints = [...points, trophyPoint]
                  const canvasHeight = trophyPoint.y + 72

                  return (
                    <section key={mod.id} className="space-y-4">
                      {/* Editorial Chapter Divider */}
                      <div className="flex items-center gap-3">
                        <div className="h-px flex-1 bg-border" />
                        <div className="text-center">
                          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                            Unit {modIdx + 1} · {mod.weekLabel}
                          </p>
                          <h3 className="font-editorial text-lg font-medium text-foreground">
                            {mod.title}
                          </h3>
                        </div>
                        <div className="h-px flex-1 bg-border" />
                      </div>

                      {/* Fixed-Coordinate Stepping-Stone Trail Canvas */}
                      <div
                        className="relative mx-auto"
                        style={{ width: PATH_WIDTH, height: canvasHeight }}
                      >
                        {/* Continuous Dual-Layer SVG Winding Trail */}
                        <svg
                          width={PATH_WIDTH}
                          height={canvasHeight}
                          viewBox={`0 0 ${PATH_WIDTH} ${canvasHeight}`}
                          className="pointer-events-none absolute inset-0"
                          aria-hidden="true"
                        >
                          {allPoints.slice(0, -1).map((pt, idx) => {
                            const next = allPoints[idx + 1]
                            const midY = (pt.y + next.y) / 2
                            const d = `M ${pt.x} ${pt.y} C ${pt.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`
                            const segmentDone = pt.done
                            return (
                              <g key={idx}>
                                {/* Soft outer paper-stone pathway bed */}
                                <path
                                  d={d}
                                  fill="none"
                                  stroke="var(--path-bed)"
                                  strokeWidth="16"
                                  strokeLinecap="round"
                                />
                                {/* Crisp inner trail line */}
                                <path
                                  d={d}
                                  fill="none"
                                  stroke={segmentDone ? 'var(--success)' : 'var(--path-line)'}
                                  strokeWidth="3.5"
                                  strokeLinecap="round"
                                  strokeDasharray={segmentDone ? undefined : '6 7'}
                                />
                              </g>
                            )
                          })}
                        </svg>

                        {/* Lesson Stepping Stones positioned at exact SVG coordinates */}
                        {allPoints.map((pt, idx) => {
                          if (pt.isTrophy) {
                            return (
                              <div
                                key="trophy"
                                className="absolute -translate-x-1/2 -translate-y-1/2"
                                style={{ left: pt.x, top: pt.y }}
                              >
                                <div className="relative flex flex-col items-center">
                                  <div
                                    className={cn(
                                      'flex size-13 items-center justify-center rounded-2xl border-2',
                                      pt.done
                                        ? 'border-success bg-success text-success-foreground'
                                        : 'border-border bg-card text-muted-foreground',
                                    )}
                                  >
                                    <Trophy className="size-5" />
                                  </div>
                                  <span className="absolute top-15 whitespace-nowrap text-[11px] font-medium text-muted-foreground">
                                    {pt.done ? 'Unit Complete' : 'Unit Milestone'}
                                  </span>
                                </div>
                              </div>
                            )
                          }

                          const lesson = pt.lesson!
                          const isDone = pt.done
                          const isCurrent = lesson.id === nextLesson.id

                          return (
                            <div
                              key={lesson.id}
                              className="absolute -translate-x-1/2 -translate-y-1/2"
                              style={{ left: pt.x, top: pt.y }}
                            >
                              <div className="relative flex flex-col items-center">
                                {/* Floating START badge positioned cleanly above stone without shifting Y */}
                                {isCurrent && !isDone && (
                                  <span className="animate-gentle-float absolute -top-9 whitespace-nowrap rounded-full border border-border bg-card px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-foreground shadow-xs">
                                    START
                                  </span>
                                )}

                                {isCurrent && !isDone && (
                                  <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -inset-2 rounded-full border-2 border-foreground/20 animate-pulse-ring"
                                  />
                                )}

                                <button
                                  type="button"
                                  aria-label={`${lesson.title} (${lesson.minutes} min)`}
                                  onClick={() => setPreviewLesson(lesson)}
                                  className={cn(
                                    'relative flex size-16 items-center justify-center rounded-full border-2 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                                    isDone &&
                                      'stone-done border-success bg-success text-success-foreground',
                                    !isDone &&
                                      isCurrent &&
                                      'stone-active border-primary bg-primary text-primary-foreground',
                                    !isDone &&
                                      !isCurrent &&
                                      'stone-upcoming border-border bg-card text-foreground hover:bg-secondary',
                                  )}
                                >
                                  {isDone ? (
                                    <Check className="size-6 stroke-[2.5]" />
                                  ) : isCurrent ? (
                                    <Play className="ml-0.5 size-6 fill-current" />
                                  ) : (
                                    <span className="text-sm font-semibold text-muted-foreground">
                                      {idx + 1}
                                    </span>
                                  )}
                                </button>

                                {/* Crisp label anchored below stone without altering path spacing */}
                                <span className="pointer-events-none absolute top-[74px] w-44 text-center text-xs font-medium leading-tight text-foreground">
                                  {lesson.title}
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </section>
                  )
                })}

                {/* Next CEFR Gate Transition */}
                <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-card/70 px-5 py-6 text-center">
                  <Flag className="size-5 text-muted-foreground" />
                  <p className="font-editorial mt-2 text-lg font-medium text-foreground">
                    {phase.level === 'A1' && 'Next Stage: CEFR A2 Elementary'}
                    {phase.level === 'A2' && 'Next Stage: CEFR B1 Intermediate'}
                    {phase.level === 'B1' && 'B1 Complete · B2 → C1 & Writing Coming Next'}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {phase.level === 'A1' && 'Ready for Dative, Past Tense & Clauses?'}
                    {phase.level === 'A2' && 'Ready for Genitive, Passive, Konjunktiv II & Fluency?'}
                    {phase.level === 'B1' && 'Keep speaking daily & reviewing your SM-2 queue.'}
                  </p>
                  {phase.level !== 'B1' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-3"
                      onClick={() =>
                        setSelectedPhase(phase.level === 'A1' ? 'A2' : 'B1')
                      }
                    >
                      Continue to {phase.level === 'A1' ? 'A2' : 'B1'} Path
                    </Button>
                  )}
                </div>
              </div>
            </TabsContent>
          )
        })}
      </Tabs>

      {/* Clean shadcn Dialog when tapping any stepping stone */}
      <Dialog
        open={previewLesson !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewLesson(null)
        }}
      >
        <DialogContent>
          {previewLesson && (
            <>
              <DialogHeader>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  CEFR {previewLesson.level} ·{' '}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" /> {previewLesson.minutes} min
                  </span>{' '}
                  · +{previewLesson.xpReward} XP
                </p>
                <DialogTitle className="font-editorial pt-1 text-2xl font-normal">
                  {previewLesson.title}
                </DialogTitle>
                <DialogDescription className="text-sm">
                  {previewLesson.subtitle}
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setPreviewLesson(null)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    const id = previewLesson.id
                    setPreviewLesson(null)
                    startLesson(id)
                  }}
                >
                  {completedSet.has(previewLesson.id) ? 'Review Lesson' : 'Start Lesson'}
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
