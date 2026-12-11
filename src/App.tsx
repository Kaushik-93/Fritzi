import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { BookOpen, Compass, Flame, Mic, Moon, Sun, User } from 'lucide-react'
import { useAppStore, type AppTab } from '@/state/store'
import { RoadmapScreen } from '@/screens/RoadmapScreen'
import { LessonRunnerScreen } from '@/screens/LessonRunnerScreen'
import { SpeakScreen } from '@/screens/SpeakScreen'
import { VocabScreen } from '@/screens/VocabScreen'
import { ProfileScreen } from '@/screens/ProfileScreen'
import { GrammarReferenceDialog } from '@/components/GrammarReferenceDialog'
import { AboutFritziDialog } from '@/components/AboutFritziDialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: typeof Compass }> = [
  { id: 'roadmap', label: 'Roadmap', icon: Compass },
  { id: 'speak', label: 'Speak', icon: Mic },
  { id: 'vocab', label: 'Review', icon: BookOpen },
  { id: 'profile', label: 'Progress', icon: User },
]

/**
 * Root application shell for Fritzi.
 * Lands directly on the stepping-stone Roadmap with editorial hairline navigation on desktop,
 * thumb-first 4-tab bottom bar on mobile, accessible skip-to-content navigation, quick Grammar
 * Reference dialog, Light/Dark toggle, and rightmost `?` About Fritzi dialog.
 */
function App() {
  const ready = useAppStore((s) => s.ready)
  const activeTab = useAppStore((s) => s.activeTab)
  const activeLessonId = useAppStore((s) => s.activeLessonId)
  const profile = useAppStore((s) => s.profile)
  const init = useAppStore((s) => s.init)
  const setTab = useAppStore((s) => s.setTab)

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      const saved = localStorage.getItem('deutschschritt_theme')
      if (saved === 'dark') return true
      if (saved === 'light') return false
    } catch {
      // Ignore storage errors in restricted environments
    }
    return false
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    try {
      localStorage.setItem('deutschschritt_theme', isDark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors
    }
  }, [isDark])

  useEffect(() => {
    void init()
  }, [init])

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Accessible Skip Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-md focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>

      {/* Minimalist Editorial Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:px-5">
          <button
            type="button"
            onClick={() => setTab('roadmap')}
            className="flex shrink-0 items-center gap-2 rounded-md text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src="/favicon.svg"
              alt=""
              aria-hidden="true"
              className="size-7 rounded-lg shadow-xs"
            />
            <span className="flex items-baseline gap-2">
              <span className="font-editorial text-xl font-medium text-foreground">Fritzi</span>
              <span className="hidden text-xs text-muted-foreground sm:inline">A1 → B1</span>
            </span>
          </button>

          {/* Desktop Underline Navigation */}
          <nav className="hidden h-full items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = !activeLessonId && activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'relative flex h-full items-center text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-foreground" />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Quiet Status Metrics, Grammar Reference, Light/Dark Toggle & Rightmost About (?) */}
          <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground sm:gap-2.5">
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <Flame
                className={cn(
                  'size-3.5',
                  profile.streak > 0 ? 'text-warning' : 'text-muted-foreground',
                )}
                aria-hidden="true"
              />
              {profile.streak}d
            </span>
            <span className="font-medium text-foreground">{profile.xp} XP</span>
            <GrammarReferenceDialog />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="size-8 rounded-md bg-card hover:bg-secondary"
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <AboutFritziDialog />
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-5 pb-28 pt-8 outline-none md:pb-16 md:pt-12"
      >
        {!ready ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <div className="size-6 animate-spin rounded-full border-2 border-border border-t-foreground" />
          </div>
        ) : activeLessonId ? (
          <LessonRunnerScreen />
        ) : (
          <>
            {activeTab === 'roadmap' && <RoadmapScreen />}
            {activeTab === 'speak' && <SpeakScreen />}
            {activeTab === 'vocab' && <VocabScreen />}
            {activeTab === 'profile' && <ProfileScreen />}
          </>
        )}
      </main>

      {/* Thumb-First Mobile Bottom Navigation */}
      {!activeLessonId && (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur-md md:hidden"
        >
          <div className="grid grid-cols-4 px-1 py-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'flex flex-col items-center justify-center gap-1 rounded-md py-1 text-[11px] transition-colors cursor-pointer',
                    isActive
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Icon className={cn('size-4', isActive && 'stroke-[2.25]')} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      )}

      {/* Privacy-friendly, cookieless daily usage analytics on Vercel */}
      <Analytics />
    </div>
  )
}

export default App
