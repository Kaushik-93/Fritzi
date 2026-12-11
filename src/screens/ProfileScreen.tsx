import { type ChangeEvent, useRef, useState } from 'react'
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Download,
  Flame,
  HardDrive,
  Mic,
  RotateCcw,
  Snail,
  Trophy,
  Upload,
} from 'lucide-react'
import { ALL_LESSONS } from '@/curriculum/curriculum'
import { ROLE_PLAY_MISSIONS } from '@/curriculum/dialogues'
import {
  db,
  DEFAULT_PROFILE,
  localDateKey,
  type CardReview,
  type LearnerProfile,
} from '@/db/db'
import { useAppStore } from '@/state/store'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

/** Versioned local backup envelope written by Export Progress and validated on Import. */
interface DeutschSchrittBackup {
  app: 'deutschschritt'
  version: 1
  exportedAt: string
  profile: LearnerProfile
  reviewState: CardReview[]
}

interface BackupFeedback {
  kind: 'success' | 'error'
  message: string
}

const VALID_LEVELS = new Set(['A1', 'A2', 'B1'])

/** Returns true when value is a finite, non-negative number. */
function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

/** Returns true when value is an array containing only strings. */
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

/**
 * Validates and sanitizes an untrusted JSON backup file before writing to IndexedDB.
 * Throws a descriptive Error if the schema does not match DeutschSchritt's local backup format.
 */
function parseAndValidateBackup(raw: unknown): {
  profile: LearnerProfile
  reviewState: CardReview[]
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Invalid backup file: expected a JSON object.')
  }

  const record = raw as Record<string, unknown>
  if (record.app !== 'deutschschritt' || record.version !== 1) {
    throw new Error('Unrecognized backup format. Please select a DeutschSchritt JSON export file.')
  }

  if (!record.profile || typeof record.profile !== 'object' || Array.isArray(record.profile)) {
    throw new Error('Backup file is missing a valid learner profile.')
  }

  const p = record.profile as Record<string, unknown>
  const startingLevel = p.startingLevel
  if (typeof startingLevel !== 'string' || !VALID_LEVELS.has(startingLevel)) {
    throw new Error('Backup profile contains an invalid CEFR starting level.')
  }

  const numericFields = [
    'dailyXpGoal',
    'xp',
    'todayXp',
    'todayLessonsCount',
    'todayReviewsCount',
    'todaySpokenCount',
    'todayMissionsCount',
    'streak',
    'spokenDrillsCompleted',
    'speakingScoreSum',
    'speakingScoreCount',
  ] as const

  for (const field of numericFields) {
    if (!isNonNegativeNumber(p[field])) {
      throw new Error(`Backup profile has an invalid numeric value for "${field}".`)
    }
  }

  if (!isStringArray(p.completedLessonIds) || !isStringArray(p.completedMissionIds)) {
    throw new Error('Backup profile has invalid completed lesson or mission lists.')
  }

  if (!Array.isArray(record.reviewState)) {
    throw new Error('Backup file is missing a valid SM-2 reviewState array.')
  }

  const sanitizedReviews: CardReview[] = []
  for (const entry of record.reviewState) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      throw new Error('Backup reviewState contains a malformed card entry.')
    }
    const r = entry as Record<string, unknown>
    if (
      typeof r.cardId !== 'string' ||
      r.cardId.trim().length === 0 ||
      typeof r.easeFactor !== 'number' ||
      !Number.isFinite(r.easeFactor) ||
      r.easeFactor < 1.3 ||
      !isNonNegativeNumber(r.intervalDays) ||
      !isNonNegativeNumber(r.reps) ||
      !isNonNegativeNumber(r.lapseCount) ||
      !isNonNegativeNumber(r.dueDate) ||
      !isNonNegativeNumber(r.lastReviewedAt)
    ) {
      throw new Error('Backup reviewState contains an invalid SM-2 scheduling record.')
    }
    sanitizedReviews.push({
      cardId: r.cardId,
      easeFactor: r.easeFactor,
      intervalDays: r.intervalDays,
      reps: r.reps,
      lapseCount: r.lapseCount,
      dueDate: r.dueDate,
      lastReviewedAt: r.lastReviewedAt,
    })
  }

  const sanitizedProfile: LearnerProfile = {
    ...DEFAULT_PROFILE,
    id: 1,
    name: typeof p.name === 'string' && p.name.trim() ? p.name.trim() : DEFAULT_PROFILE.name,
    startingLevel: startingLevel as LearnerProfile['startingLevel'],
    dailyXpGoal: p.dailyXpGoal as number,
    xp: p.xp as number,
    todayXp: p.todayXp as number,
    todayLessonsCount: p.todayLessonsCount as number,
    todayReviewsCount: p.todayReviewsCount as number,
    todaySpokenCount: p.todaySpokenCount as number,
    todayMissionsCount: p.todayMissionsCount as number,
    lastStudyDate: typeof p.lastStudyDate === 'string' ? p.lastStudyDate : '',
    streak: p.streak as number,
    completedLessonIds: [...new Set(p.completedLessonIds)],
    completedMissionIds: [...new Set(p.completedMissionIds)],
    spokenDrillsCompleted: p.spokenDrillsCompleted as number,
    speakingScoreSum: p.speakingScoreSum as number,
    speakingScoreCount: p.speakingScoreCount as number,
    slowAudioDefault: Boolean(p.slowAudioDefault),
    startedAt: typeof p.startedAt === 'string' && p.startedAt ? p.startedAt : localDateKey(),
  }

  return { profile: sanitizedProfile, reviewState: sanitizedReviews }
}

const PACE_OPTIONS = [
  { xp: 50, label: 'Casual · 20 min/day', sub: '50 XP/day' },
  { xp: 120, label: 'A1 → B1 in 3–4 mo · 1 hr/day', sub: '120 XP/day (Recommended)' },
  { xp: 180, label: 'Intensive · 90 min/day', sub: '180 XP/day' },
]

/**
 * Learner profile, 3–4 month study pace settings, milestone badges, and safe data reset.
 */
export function ProfileScreen() {
  const profile = useAppStore((s) => s.profile)
  const reviewMap = useAppStore((s) => s.reviewMap)
  const updateSettings = useAppStore((s) => s.updateSettings)
  const resetProgress = useAppStore((s) => s.resetProgress)

  const [nameInput, setNameInput] = useState(profile.name)
  const [savedNotice, setSavedNotice] = useState(false)
  const [backupFeedback, setBackupFeedback] = useState<BackupFeedback | null>(null)
  const [isTransferring, setIsTransferring] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const avgSpeaking =
    profile.speakingScoreCount > 0
      ? Math.round(profile.speakingScoreSum / profile.speakingScoreCount)
      : 0

  const badges = [
    {
      title: 'First Step',
      desc: 'Complete your first micro-lesson',
      earned: profile.completedLessonIds.length >= 1,
    },
    {
      title: 'Voice Unlocked',
      desc: 'Complete 5 spoken German drills',
      earned: profile.spokenDrillsCompleted >= 5,
    },
    {
      title: 'Real-World Speaker',
      desc: 'Finish a full Role-Play Mission',
      earned: profile.completedMissionIds.length >= 1,
    },
    {
      title: '3-Day Habit',
      desc: 'Maintain a 3-day learning streak',
      earned: profile.streak >= 3,
    },
    {
      title: 'Vocab Builder',
      desc: 'Practice 25 Goethe words via SM-2',
      earned: Object.keys(reviewMap).length >= 25,
    },
    {
      title: 'Roadmap Finisher',
      desc: 'Complete all 16-week core lessons',
      earned: profile.completedLessonIds.length >= ALL_LESSONS.length,
    },
  ]

  const handleNameSave = async () => {
    const trimmed = nameInput.trim() || 'Learner'
    await updateSettings({ name: trimmed })
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 1800)
  }

  /**
   * Exports Dexie `db.profile` and `db.reviewState` into a portable JSON file
   * so learners can back up or transfer progress across devices without a server.
   */
  const handleExportProgress = async () => {
    setIsTransferring(true)
    setBackupFeedback(null)
    try {
      const [storedProfile, reviewStates] = await Promise.all([
        db.profile.get(1),
        db.reviewState.toArray(),
      ])

      const payload: DeutschSchrittBackup = {
        app: 'deutschschritt',
        version: 1,
        exportedAt: new Date().toISOString(),
        profile: storedProfile ?? profile,
        reviewState: reviewStates,
      }

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `deutschschritt-backup-${localDateKey()}.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)

      setBackupFeedback({
        kind: 'success',
        message: `Backup exported (${payload.profile.xp} XP, ${reviewStates.length} review ${
          reviewStates.length === 1 ? 'card' : 'cards'
        }).`,
      })
    } catch {
      setBackupFeedback({
        kind: 'error',
        message: 'Could not export local progress. Please try again.',
      })
    } finally {
      setIsTransferring(false)
    }
  }

  /**
   * Reads, validates, and atomically restores a DeutschSchritt JSON backup into
   * Dexie `db.profile` and `db.reviewState`, then syncs the in-memory store.
   */
  const handleImportFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setIsTransferring(true)
    setBackupFeedback(null)

    try {
      const text = await file.text()
      let parsed: unknown
      try {
        parsed = JSON.parse(text)
      } catch {
        throw new Error('The selected file is not valid JSON.')
      }

      const validated = parseAndValidateBackup(parsed)

      await db.transaction('rw', db.profile, db.reviewState, async () => {
        await db.profile.put(validated.profile)
        await db.reviewState.clear()
        if (validated.reviewState.length > 0) {
          await db.reviewState.bulkPut(validated.reviewState)
        }
      })

      const nextReviewMap: Record<string, CardReview> = {}
      for (const item of validated.reviewState) {
        nextReviewMap[item.cardId] = item
      }

      useAppStore.setState({
        profile: validated.profile,
        reviewMap: nextReviewMap,
      })
      setNameInput(validated.profile.name)

      setBackupFeedback({
        kind: 'success',
        message: `Progress restored (${validated.profile.xp} XP, ${validated.reviewState.length} review ${
          validated.reviewState.length === 1 ? 'card' : 'cards'
        }).`,
      })
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not import backup file. Please check the file.'
      setBackupFeedback({ kind: 'error', message })
    } finally {
      setIsTransferring(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Progress &amp; Study Plan</h1>
        <p className="text-sm text-muted-foreground">
          100% offline &amp; private — all progress is stored locally in your browser.
        </p>
      </div>

      {/* Stats Summary */}
      <div className="grid gap-3 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Total XP</p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold">
              <Trophy className="size-5 text-primary" />
              {profile.xp}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Current Streak</p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold">
              <Flame className="size-5 text-warning" />
              {profile.streak}d
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Speaking Avg</p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold">
              <Mic className="size-5 text-success" />
              {profile.speakingScoreCount > 0 ? `${avgSpeaking}%` : '—'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Missions</p>
            <p className="mt-1 text-2xl font-bold">
              {profile.completedMissionIds.length}/{ROLE_PLAY_MISSIONS.length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Preferences Card */}
      <Card>
        <CardHeader>
          <CardTitle>Study Preferences</CardTitle>
          <CardDescription>
            Tailor your daily XP target and default German audio speed.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="learner-name" className="text-sm font-medium">
              Your Name
            </label>
            <div className="flex max-w-sm gap-2">
              <Input
                id="learner-name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              <Button onClick={() => void handleNameSave()}>
                {savedNotice ? 'Saved!' : 'Save'}
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <p className="text-sm font-medium">Starting Level (Saved Locally in IndexedDB)</p>
            <p className="text-xs text-muted-foreground">
              Already know the basics? Jump straight into A2 or B1 anytime—your roadmap starts here.
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {(
                [
                  { id: 'A1', title: 'Start at A1', sub: 'Complete beginner' },
                  { id: 'A2', title: 'Start at A2', sub: 'Know basic phrases' },
                  { id: 'B1', title: 'Start at B1', sub: 'Intermediate speaker' },
                ] as const
              ).map((lvl) => (
                <Button
                  key={lvl.id}
                  type="button"
                  variant={profile.startingLevel === lvl.id ? 'default' : 'outline'}
                  className="h-auto flex-col items-start p-3 text-left"
                  onClick={() => void updateSettings({ startingLevel: lvl.id })}
                >
                  <span className="text-xs font-semibold">{lvl.title}</span>
                  <span className="text-[11px] opacity-80">{lvl.sub}</span>
                </Button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <p className="text-sm font-medium">Daily Goal Pace</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {PACE_OPTIONS.map((opt) => (
                <Button
                  key={opt.xp}
                  type="button"
                  variant={profile.dailyXpGoal === opt.xp ? 'default' : 'outline'}
                  className="h-auto flex-col items-start p-3 text-left"
                  onClick={() => void updateSettings({ dailyXpGoal: opt.xp })}
                >
                  <span className="text-xs font-semibold">{opt.label}</span>
                  <span className="text-[11px] opacity-80">{opt.sub}</span>
                </Button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-sm font-medium">
                <Snail className="size-4 text-primary" />
                Slow Audio by Default (0.7×)
              </p>
              <p className="text-xs text-muted-foreground">
                Great for Month 1 while your ear adjusts to German pronunciation.
              </p>
            </div>
            <Button
              variant={profile.slowAudioDefault ? 'default' : 'outline'}
              size="sm"
              onClick={() =>
                void updateSettings({ slowAudioDefault: !profile.slowAudioDefault })
              }
            >
              {profile.slowAudioDefault ? 'Slow (0.7×) On' : 'Normal (1.0×)'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Milestones & Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="size-5 text-warning" />
            Milestones
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => (
            <div
              key={b.title}
              className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{b.title}</p>
                  <Badge variant={b.earned ? 'success' : 'secondary'}>
                    {b.earned ? 'Unlocked' : 'Locked'}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{b.desc}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Local Backup & Device Sync */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="size-5 text-primary" />
            Backup &amp; Transfer Progress
          </CardTitle>
          <CardDescription>
            Export your profile, streaks, and SM-2 review deck to a local JSON file, or restore a
            backup to move seamlessly between laptop and phone—zero server required.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isTransferring}
              onClick={() => void handleExportProgress()}
            >
              <Download className="size-4" />
              Export Progress (JSON)
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={isTransferring}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="size-4" />
              Import Progress (JSON)
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              aria-label="Import DeutschSchritt progress JSON file"
              onChange={(e) => void handleImportFileChange(e)}
            />
          </div>

          {backupFeedback && (
            <div
              role="status"
              aria-live="polite"
              className={
                backupFeedback.kind === 'success'
                  ? 'flex items-center gap-2 rounded-lg border border-success/40 bg-success/10 px-3.5 py-2.5 text-xs font-medium text-foreground'
                  : 'flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive'
              }
            >
              {backupFeedback.kind === 'success' ? (
                <CheckCircle2 className="size-4 shrink-0 text-success" />
              ) : (
                <AlertCircle className="size-4 shrink-0 text-destructive" />
              )}
              <span>{backupFeedback.message}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reset Progress */}
      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
              <RotateCcw className="size-4" />
              Reset All Progress
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reset all local progress?</DialogTitle>
              <DialogDescription>
                This clears your XP, streak, completed lessons, and SM-2 vocabulary history on this
                device. You cannot undo this action.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end gap-2 pt-2">
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive" onClick={() => void resetProgress()}>
                  Yes, Reset Everything
                </Button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
