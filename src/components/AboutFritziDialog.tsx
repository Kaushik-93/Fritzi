import { useEffect, useRef, useState } from 'react'
import { Check, HelpCircle, Lock, Share2, ShieldCheck, Sparkles } from 'lucide-react'
import { VOCAB_BANK } from '@/lessons/vocab'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'

/**
 * Self-contained "About Fritzi" info & help dialog triggered by the rightmost `?`
 * icon button in the top navbar. Explains Fritzi's 3–4 month Goethe A1–B1 method,
 * upcoming B2–C1 roadmap, 100% browser-local privacy guarantee, and sharing link.
 */
export function AboutFritziDialog() {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  /**
   * Share the Fritzi URL via the native Web Share API when supported,
   * falling back to clipboard copy with a brief "Link copied!" confirmation.
   */
  const handleShare = async () => {
    const shareUrl = window.location.origin
    const shareData = {
      title: 'Fritzi — Learn German A1 to B1',
      text: 'Free, calm, 100% browser-local German learning studio with Goethe A1–B1 grammar, local Whisper speaking practice, and SM-2 spaced repetition.',
      url: shareUrl,
    }

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData)
        return
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = shareUrl
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setCopied(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 2500)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="About Fritzi"
          title="About Fritzi"
          className="size-8 rounded-md bg-card hover:bg-secondary"
        >
          <HelpCircle className="size-4" aria-hidden="true" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[88vh] max-w-lg overflow-y-auto">
        <DialogHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/favicon.svg"
              alt=""
              aria-hidden="true"
              className="size-9 rounded-lg shadow-xs"
            />
            <div>
              <DialogTitle className="font-editorial text-2xl font-normal text-foreground">
                About Fritzi
              </DialogTitle>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                CEFR A1 → B1 · Free &amp; Browser-Local
              </p>
            </div>
          </div>

          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            Fritzi is a calm, zero-LLM German learning studio built around complete Goethe A1–B1
            grammar, daily spoken practice with local on-device Whisper speech recognition, and
            SM-2 spaced repetition—designed for a focused 1-hour daily habit over 3–4 months.
          </DialogDescription>
        </DialogHeader>

        {/* Key Method Metrics */}
        <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-secondary/40 p-3.5 sm:grid-cols-4">
          <div>
            <p className="font-editorial text-lg font-medium text-foreground">A1 → B1</p>
            <p className="text-[11px] text-muted-foreground">Goethe grammar</p>
          </div>
          <div>
            <p className="font-editorial text-lg font-medium text-foreground">
              {VOCAB_BANK.length.toLocaleString()}
            </p>
            <p className="text-[11px] text-muted-foreground">Goethe words</p>
          </div>
          <div>
            <p className="font-editorial text-lg font-medium text-foreground">1 hr / day</p>
            <p className="text-[11px] text-muted-foreground">4 focused blocks</p>
          </div>
          <div>
            <p className="font-editorial text-lg font-medium text-foreground">0 bytes</p>
            <p className="text-[11px] text-muted-foreground">On any server</p>
          </div>
        </div>

        {/* Coming Next Roadmap */}
        <div className="space-y-1.5 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-warning">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>Coming Next · B2 → C1</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Full B2 and C1 modules plus a structured German Writing Studio (formal emails, essays,
            and Goethe exam templates) built on the same local-first architecture.
          </p>
        </div>

        <Separator />

        {/* 100% Browser-Local Privacy Guarantee */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-success">
            <Lock className="size-3.5" aria-hidden="true" />
            <span>100% Browser-Local Data Security</span>
          </div>
          <p className="text-sm font-medium text-foreground">
            We do not store any of your data. Everything lives in your browser.
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            No user accounts, no login walls, and no backend database. Your streaks, SM-2 review
            history, and level preferences stay strictly in your browser’s IndexedDB, and your
            voice is transcribed locally on your device via WebAssembly Whisper.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-success" aria-hidden="true" />
              Safe to share freely with friends
            </span>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void handleShare()}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-success" aria-hidden="true" />
                  <span>Link copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="size-3.5" aria-hidden="true" />
                  <span>Share with Friends</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
