import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  getSpeechEventState,
  subscribeRecordingEvents,
  subscribeSpeechEvents,
  type SpeechEventState,
} from '@/lib/speech'
import { cn } from '@/lib/utils'

/** Supported emotional expressions for Fritzi & the role-play cast. */
export type TutorMood =
  | 'idle'
  | 'waving'
  | 'thinking'
  | 'speaking'
  | 'listening'
  | 'celebrating'
  | 'encouraging'

/** Visual size presets for the avatar portrait (`xl` renders a 208–240px face-to-face desktop stage). */
export type TutorAvatarSize = 'sm' | 'md' | 'lg' | 'xl'

/** Distinct Duolingo-inspired cast personas for lessons and speaking role-plays. */
export type TutorCostume =
  | 'default'
  | 'barista'
  | 'doctor'
  | 'interview'
  | 'traveler'
  | 'scholar'

export interface TutorAvatarProps {
  /**
   * Desired emotional expression.
   * When `syncWithSpeech` is enabled (default), active German TTS automatically
   * transitions the character to `'speaking'` with real-time German phoneme-to-viseme lip-sync.
   */
  mood?: TutorMood
  /** Cast character look matching the lesson or role-play scenario. Defaults to `'default'` (Fritzi). */
  costume?: TutorCostume
  /** Optional short German/English coaching or encouragement speech bubble. */
  message?: string
  /** Optional subtle speaker label above the message (defaults to "Fritzi"). */
  label?: string
  /** Portrait size preset (`sm` = 56px, `md` = 72px, `lg` = 96px, `xl` = 208–240px stage). Defaults to `'md'`. */
  size?: TutorAvatarSize
  /**
   * When true, renders a single responsive avatar that appears as a compact horizontal
   * companion strip on mobile (`< lg`) and expands into a large face-to-face vertical
   * stage on desktop (`lg:`).
   */
  responsiveStage?: boolean
  /** Subscribe to browser speechSynthesis events for live phoneme-to-viseme lip-sync. Defaults to `true`. */
  syncWithSpeech?: boolean
  /** Subscribe to local microphone recording events to show `'listening'`. Defaults to `true`. */
  syncWithMic?: boolean
  /** Optional additional classes for the outer wrapper. */
  className?: string
}

/** Distinct 2D mouth visemes mapped from German orthography & digraphs. */
type GermanViseme = 'wide' | 'round' | 'closed' | 'tuck' | 'sibilant' | 'rest'

/** Flat geometric palette for each cast persona. */
interface CharacterPalette {
  backdrop: string
  skin: string
  skinShadow: string
  cheek: string
  hair: string
  hairAccent?: string
  outfit: string
  outfitAccent?: string
  glasses?: string
  earrings?: string
}

const CAST_PALETTES: Record<TutorCostume, CharacterPalette> = {
  // Fritzi Tutor: warm terracotta-auburn swept hair, cozy sage sweater, soft cream-yellow backdrop
  default: {
    backdrop: '#FFF2B8',
    skin: '#F3C19D',
    skinShadow: '#E0A880',
    cheek: '#EA8D74',
    hair: '#B94E27',
    hairAccent: '#D4663B',
    outfit: '#2E6F52',
    outfitAccent: '#235740',
  },
  // Lukas (Berlin Café): dark wavy hair, dark barista apron & cap, soft warm latte backdrop
  barista: {
    backdrop: '#F3E1CC',
    skin: '#D69972',
    skinShadow: '#BE805A',
    cheek: '#CA7A5D',
    hair: '#2D211C',
    outfit: '#2C2623',
    outfitAccent: '#B57B48',
  },
  // Dr. Müller: silver-streaked neat hair, round glasses, crisp white coat & stethoscope, mint-sage backdrop
  doctor: {
    backdrop: '#D6F2E3',
    skin: '#EBC0A2',
    skinShadow: '#D4A586',
    cheek: '#E2927F',
    hair: '#5A636E',
    hairAccent: '#DCE2EA',
    outfit: '#FFFFFF',
    outfitAccent: '#2E6F52',
    glasses: '#2E3540',
  },
  // Frau Schneider (Job Interview): sleek dark bob, gold hoop earrings, charcoal blazer & burgundy collar
  interview: {
    backdrop: '#E5DDF7',
    skin: '#C88962',
    skinShadow: '#B0724C',
    cheek: '#BE6E57',
    hair: '#2A1D19',
    outfit: '#2C2F36',
    outfitAccent: '#8E253A',
    earrings: '#F2B632',
  },
  // Frau Weber (Train Station): warm grey-brown braided hair, round glasses, amber scarf, sky-blue backdrop
  traveler: {
    backdrop: '#CDE9FC',
    skin: '#D1936D',
    skinShadow: '#B97A55',
    cheek: '#C6775E',
    hair: '#7D7068',
    hairAccent: '#9A8E86',
    outfit: '#5A7D57',
    outfitAccent: '#DA9532',
    glasses: '#6D4E39',
  },
  // Jonas / Lena (B1 Debate & Shadowing): trendy swooped hair, green glasses, dark turtleneck, sage-cream backdrop
  scholar: {
    backdrop: '#E4F1D6',
    skin: '#F6C8AB',
    skinShadow: '#E2AE8E',
    cheek: '#EC9583',
    hair: '#3A3431',
    hairAccent: '#564E4A',
    outfit: '#2C2D30',
    outfitAccent: '#1F2023',
    glasses: '#2E6F52',
  },
}

const SIZE_CLASSES: Record<TutorAvatarSize, string> = {
  sm: 'size-14',
  md: 'size-[4.5rem]',
  lg: 'size-24',
  xl: 'size-52 xl:size-60',
}

/** Snappy Duolingo-style spring transition for expressive head & hand motions. */
const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 22,
}

/** Equalizer bar heights per active viseme while speaking. */
const VISEME_EQ_BARS: Record<GermanViseme, readonly [number, number, number, number, number]> = {
  wide: [11, 18, 22, 16, 10],
  round: [8, 14, 18, 14, 9],
  sibilant: [7, 12, 10, 14, 7],
  tuck: [6, 10, 12, 9, 6],
  closed: [4, 6, 5, 6, 4],
  rest: [5, 8, 6, 8, 5],
}

/**
 * Classifies a character position in a German phrase into a crisp 2D viseme
 * (handling German digraphs/trigraphs `sch`, `ei`, `eu`, `äu`, `ie`, umlauts, and `ß`).
 */
function classifyGermanViseme(text: string, index: number): GermanViseme {
  if (!text) return 'rest'
  const clamped = Math.max(0, Math.min(index, text.length - 1))
  const slice = text.slice(clamped, clamped + 3).toLowerCase()
  const ch = slice[0]
  if (!ch || /[\s.,!?;:„“"'()–—-]/.test(ch)) return 'rest'

  if (slice.startsWith('sch')) return 'sibilant'
  if (slice.startsWith('eu') || slice.startsWith('äu')) return 'round'
  if (slice.startsWith('ei') || slice.startsWith('ie') || slice.startsWith('ai')) return 'wide'

  if (ch === 'b' || ch === 'm' || ch === 'p') return 'closed'
  if (ch === 'f' || ch === 'v' || ch === 'w') return 'tuck'
  if (ch === 's' || ch === 'z' || ch === 'ß') return 'sibilant'
  if (ch === 'o' || ch === 'ö' || ch === 'u' || ch === 'ü') return 'round'
  if (ch === 'a' || ch === 'ä' || ch === 'e' || ch === 'i' || ch === 'y') return 'wide'

  const next = slice[1]
  if (next === 'o' || next === 'ö' || next === 'u' || next === 'ü') return 'round'
  if (next === 'a' || next === 'ä' || next === 'e' || next === 'i') return 'wide'
  return 'sibilant'
}

/**
 * Interactive 2D flat-geometric Duolingo-style illustrated German companion ("Fritzi" & cast).
 *
 * Renders razor-sharp flat SVG characters inside rounded-square pastel portrait frames
 * animated with Framer Motion springs (fully respecting `prefers-reduced-motion`).
 * Features 6 distinct cast personas, live German phoneme-to-viseme lip-sync driven by
 * `subscribeSpeechEvents`, starry celebrating eyes, periodic blinking, desktop pointer
 * pupil tracking, and responsive 50/50 desktop stage + compact mobile strip support.
 */
export function TutorAvatar({
  mood = 'idle',
  costume = 'default',
  message,
  label = 'Fritzi',
  size = 'md',
  responsiveStage = false,
  syncWithSpeech = true,
  syncWithMic = true,
  className,
}: TutorAvatarProps) {
  const uid = useId()
  const clipId = `fritzi-2d-clip-${uid}`
  const containerRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = Boolean(useReducedMotion())

  const [speechState, setSpeechState] = useState<SpeechEventState>(() =>
    syncWithSpeech
      ? getSpeechEventState()
      : { speaking: false, text: '', boundaryTick: 0, charIndex: 0 },
  )
  const [isMicRecording, setIsMicRecording] = useState(false)
  const [activeViseme, setActiveViseme] = useState<GermanViseme>('rest')
  const [isBlinking, setIsBlinking] = useState(false)
  const [gaze, setGaze] = useState<{ x: number; y: number }>({ x: 0, y: 0 })

  const lastBoundaryTimeRef = useRef<number>(0)
  const speechAnchorRef = useRef<{ text: string; charIndex: number }>({ text: '', charIndex: 0 })

  // Subscribe to global German TTS lifecycle & character-boundary events
  useEffect(() => {
    if (!syncWithSpeech) return
    const initial = getSpeechEventState()
    setSpeechState(initial)
    speechAnchorRef.current = { text: initial.text, charIndex: initial.charIndex }

    return subscribeSpeechEvents((next) => {
      setSpeechState(next)
      speechAnchorRef.current = { text: next.text, charIndex: next.charIndex }
      if (next.speaking) {
        lastBoundaryTimeRef.current = performance.now()
        setActiveViseme(classifyGermanViseme(next.text, next.charIndex))
      } else {
        setActiveViseme('rest')
      }
    })
  }, [syncWithSpeech])

  // Subscribe to local microphone recording events for attentive listening
  useEffect(() => {
    if (!syncWithMic) return
    return subscribeRecordingEvents((recording) => {
      setIsMicRecording(recording)
    })
  }, [syncWithMic])

  // Resolve effective mood: live TTS > live mic recording > caller-provided mood
  const effectiveMood: TutorMood =
    syncWithSpeech && speechState.speaking
      ? 'speaking'
      : syncWithMic && isMicRecording
        ? 'listening'
        : mood

  // Advance virtual German phoneme cursor smoothly between speechSynthesis boundaries
  useEffect(() => {
    if (effectiveMood !== 'speaking') {
      setActiveViseme('rest')
      return
    }
    if (prefersReduced) {
      setActiveViseme('wide')
      return
    }

    const fallbackSeq: GermanViseme[] = ['wide', 'round', 'sibilant', 'closed', 'wide', 'tuck']
    let fallbackStep = 0

    const intervalId = window.setInterval(() => {
      const { text, charIndex } = speechAnchorRef.current
      if (text.length > 0) {
        const elapsedSec = Math.max(0, (performance.now() - lastBoundaryTimeRef.current) / 1000)
        const virtualIdx = Math.min(text.length - 1, Math.floor(charIndex + elapsedSec * 11))
        setActiveViseme(classifyGermanViseme(text, virtualIdx))
      } else {
        fallbackStep = (fallbackStep + 1) % fallbackSeq.length
        setActiveViseme(fallbackSeq[fallbackStep])
      }
    }, 95)

    return () => window.clearInterval(intervalId)
  }, [effectiveMood, prefersReduced])

  // Natural periodic eye blinking (paused on starry celebrating eyes)
  useEffect(() => {
    if (prefersReduced || effectiveMood === 'celebrating') {
      setIsBlinking(false)
      return
    }

    let closeId: number | null = null
    let scheduleId: number | null = null

    const scheduleNextBlink = () => {
      const delayMs = 2800 + Math.floor(Math.random() * 2200)
      scheduleId = window.setTimeout(() => {
        setIsBlinking(true)
        closeId = window.setTimeout(() => {
          setIsBlinking(false)
          scheduleNextBlink()
        }, 125)
      }, delayMs)
    }

    scheduleNextBlink()

    return () => {
      if (scheduleId !== null) window.clearTimeout(scheduleId)
      if (closeId !== null) window.clearTimeout(closeId)
    }
  }, [effectiveMood, prefersReduced])

  // Gentle desktop mouse/pointer pupil tracking
  useEffect(() => {
    if (prefersReduced) return
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)))
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)))
      setGaze({ x: dx * 3.2, y: dy * 2.4 })
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [prefersReduced])

  const palette = CAST_PALETTES[costume]
  const isStaticStage = !responsiveStage && size === 'xl'
  const instant = { duration: 0 }

  // Resolve pupil offset (up-right glance in 'thinking', gentle pointer tracking otherwise)
  const pupilOffset =
    effectiveMood === 'thinking'
      ? { x: 3.4, y: -3.2 }
      : effectiveMood === 'listening'
        ? { x: 0, y: -0.8 }
        : prefersReduced
          ? { x: 0, y: 0 }
          : gaze

  // Whole-character expressive choreography
  const characterAnimate = prefersReduced
    ? { y: 0, scale: 1 }
    : effectiveMood === 'celebrating'
      ? { y: [0, -9, 0, -5, 0], scale: [1, 1.04, 0.98, 1.02, 1] }
      : effectiveMood === 'waving'
        ? { y: [0, -3.5, 0], scale: 1 }
        : effectiveMood === 'listening'
          ? { y: -1, scale: 1.04 }
          : { y: [0, -1.6, 0], scale: 1 }

  const characterTransition = prefersReduced
    ? instant
    : effectiveMood === 'celebrating'
      ? { duration: 0.9, repeat: 1, ease: 'easeInOut' as const }
      : effectiveMood === 'waving'
        ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' as const }
        : effectiveMood === 'listening'
          ? SNAPPY_SPRING
          : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' as const }

  // Head tilt & speaking rhythm
  const headAnimate = prefersReduced
    ? { rotate: effectiveMood === 'thinking' ? 6 : effectiveMood === 'encouraging' ? -5 : 0, y: 0 }
    : effectiveMood === 'thinking'
      ? { rotate: 6.5, y: -1 }
      : effectiveMood === 'encouraging'
        ? { rotate: [-4, -7, -4], y: [0, 1.5, 0] }
        : effectiveMood === 'speaking'
          ? {
              rotate: activeViseme === 'wide' ? -2 : activeViseme === 'round' ? 1.8 : 0,
              y: activeViseme === 'wide' ? -2 : 0,
            }
          : effectiveMood === 'waving'
            ? { rotate: [-3, 3, -3], y: 0 }
            : effectiveMood === 'celebrating'
              ? { rotate: [-3, 3, -1.5, 0], y: -1.5 }
              : { rotate: 0, y: 0 }

  const headTransition = prefersReduced
    ? instant
    : effectiveMood === 'encouraging'
      ? { duration: 2.0, repeat: 2, ease: 'easeInOut' as const }
      : effectiveMood === 'waving'
        ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' as const }
        : SNAPPY_SPRING

  const showStarryEyes = effectiveMood === 'celebrating' || effectiveMood === 'waving'
  const eqHeights = VISEME_EQ_BARS[activeViseme]

  const frameRingClass =
    effectiveMood === 'celebrating'
      ? 'ring-2 ring-success/80 shadow-md'
      : effectiveMood === 'speaking' || effectiveMood === 'listening'
        ? 'ring-2 ring-warning/80 shadow-md'
        : effectiveMood === 'waving'
          ? 'ring-2 ring-warning/45 shadow-sm'
          : 'ring-1 ring-border shadow-sm'

  return (
    <div
      ref={containerRef}
      data-testid="tutor-avatar"
      data-mood={effectiveMood}
      data-costume={costume}
      data-renderer="duolingo-2d"
      className={cn(
        responsiveStage
          ? 'flex items-center gap-3.5 lg:flex-col lg:items-center lg:gap-5 lg:rounded-2xl lg:border lg:border-border lg:bg-card/85 lg:p-6 lg:text-center xl:p-8'
          : isStaticStage
            ? 'flex flex-col items-center gap-5 rounded-2xl border border-border bg-card/85 p-6 text-center xl:p-8'
            : 'flex items-center gap-3.5',
        className,
      )}
    >
      {/* Duolingo-Style Rounded-Square Portrait Frame */}
      <div
        className={cn(
          'relative shrink-0',
          responsiveStage ? 'size-14 lg:size-52 xl:size-60' : SIZE_CLASSES[size],
        )}
      >
        {/* Soft pulsing acoustic ring while listening */}
        {effectiveMood === 'listening' && !prefersReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[1.15rem] border-2 border-warning/55 animate-pulse-ring lg:rounded-[1.85rem]"
          />
        )}

        <div
          className={cn(
            'relative size-full overflow-hidden rounded-[1.15rem] transition-shadow lg:rounded-[1.85rem]',
            frameRingClass,
          )}
        >
          <svg
            viewBox="0 0 160 160"
            role="img"
            aria-label={`${label} — ${effectiveMood}`}
            className="size-full select-none"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width="160" height="160" rx="28" />
              </clipPath>
            </defs>

            {/* Soft Flat Pastel Backdrop */}
            <rect x="0" y="0" width="160" height="160" rx="28" fill={palette.backdrop} />

            <g clipPath={`url(#${clipId})`}>
              <motion.g
                style={{ transformOrigin: '80px 130px' }}
                animate={characterAnimate}
                transition={characterTransition}
              >
                {/* === BACK HAIR LAYER (behind head & shoulders) === */}
                {costume === 'interview' && (
                  /* Sleek dark bob framing the head */
                  <path
                    d="M34 78 C32 42, 50 28, 80 28 C110 28, 128 42, 126 78 C126 106, 120 120, 110 124 L50 124 C40 120, 34 106, 34 78 Z"
                    fill={palette.hair}
                  />
                )}
                {costume === 'traveler' && (
                  /* Warm grey-brown back hair + charming side braid (reference row 2 col 3!) */
                  <g>
                    <path
                      d="M40 66 C40 36, 56 30, 80 30 C104 30, 120 36, 120 66 L120 96 L40 96 Z"
                      fill={palette.hair}
                    />
                    {/* Side braid beads draping left */}
                    <circle cx="43" cy="100" r="8.5" fill={palette.hair} />
                    <circle cx="40" cy="115" r="8" fill={palette.hair} />
                    <circle cx="43" cy="129" r="7.5" fill={palette.hair} />
                    <circle cx="40" cy="142" r="6.5" fill={palette.hair} />
                    <rect x="36" y="145" width="9" height="4" rx="2" fill={palette.outfitAccent} />
                  </g>
                )}
                {costume === 'default' && (
                  /* Fritzi's warm terracotta-auburn fuller back hair */
                  <path
                    d="M36 74 C36 38, 52 28, 80 28 C108 28, 124 38, 124 74 C124 94, 118 106, 112 110 L48 110 C42 106, 36 94, 36 74 Z"
                    fill={palette.hair}
                  />
                )}

                {/* === SHOULDERS & OUTFIT === */}
                <g>
                  {/* Base rounded geometric shoulders */}
                  <path
                    d="M30 164 C33 130, 49 122, 80 122 C111 122, 127 130, 130 164 Z"
                    fill={palette.outfit}
                  />

                  {/* Neck */}
                  <rect x="69" y="106" width="22" height="22" rx="9" fill={palette.skinShadow} />

                  {/* Costume-specific torso details */}
                  {costume === 'default' && (
                    /* Cozy sage crew neckline trim */
                    <path
                      d="M64 123 Q80 135 96 123"
                      fill="none"
                      stroke={palette.outfitAccent}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  )}

                  {costume === 'barista' && (
                    /* White shirt + espresso barista apron & tan leather straps */
                    <g>
                      <path
                        d="M30 164 C33 130, 49 122, 80 122 C111 122, 127 130, 130 164 Z"
                        fill="#FFFFFF"
                      />
                      <rect x="52" y="132" width="56" height="34" rx="6" fill={palette.outfit} />
                      <rect x="56" y="122" width="8" height="16" rx="3" fill={palette.outfitAccent} />
                      <rect x="96" y="122" width="8" height="16" rx="3" fill={palette.outfitAccent} />
                      <circle cx="60" cy="136" r="2.5" fill="#F2B632" />
                      <circle cx="100" cy="136" r="2.5" fill="#F2B632" />
                    </g>
                  )}

                  {costume === 'doctor' && (
                    /* Crisp white doctor coat + sage scrub V-neck + flat stethoscope */
                    <g>
                      <path d="M64 122 L80 142 L96 122 Z" fill={palette.outfitAccent} />
                      <path d="M58 122 L76 146 L68 150 L53 132 Z" fill="#E6ECEF" />
                      <path d="M102 122 L84 146 L92 150 L107 132 Z" fill="#E6ECEF" />
                      {/* Stethoscope */}
                      <path
                        d="M59 124 C59 144, 70 150, 80 150 C90 150, 101 144, 101 124"
                        fill="none"
                        stroke="#2B303A"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <circle cx="98" cy="146" r="6" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
                    </g>
                  )}

                  {costume === 'interview' && (
                    /* Sharp charcoal blazer + burgundy collar blouse */
                    <g>
                      <path d="M64 122 L80 144 L96 122 Z" fill={palette.outfitAccent} />
                      <path d="M60 122 L77 148 L67 151 L53 132 Z" fill="#434752" />
                      <path d="M100 122 L83 148 L93 151 L107 132 Z" fill="#434752" />
                    </g>
                  )}

                  {costume === 'traveler' && (
                    /* Cozy amber-ochre scarf wrapped over olive coat */
                    <g>
                      <rect x="52" y="119" width="56" height="17" rx="8.5" fill={palette.outfitAccent} />
                      <rect x="86" y="130" width="14" height="28" rx="6" fill="#C48124" />
                    </g>
                  )}

                  {costume === 'scholar' && (
                    /* Sleek dark charcoal turtleneck */
                    <rect x="64" y="117" width="32" height="14" rx="5" fill={palette.outfitAccent} />
                  )}
                </g>

                {/* === ANIMATED HEAD GROUP === */}
                <motion.g
                  style={{ transformOrigin: '80px 92px' }}
                  animate={headAnimate}
                  transition={headTransition}
                >
                  {/* Circular Geometric Ears */}
                  <circle cx="45" cy="79" r="9" fill={palette.skin} />
                  <circle cx="115" cy="79" r="9" fill={palette.skin} />

                  {/* Gold Hoop Earrings for Frau Schneider ('interview') */}
                  {palette.earrings && (
                    <g fill="none" stroke={palette.earrings} strokeWidth="3.2">
                      <circle cx="42" cy="91" r="7.5" />
                      <circle cx="118" cy="91" r="7.5" />
                    </g>
                  )}

                  {/* Signature Duolingo Rounded-Rectangle Head */}
                  <rect x="46" y="42" width="68" height="72" rx="22" fill={palette.skin} />

                  {/* Rosy Flat Oval Cheeks */}
                  <ellipse
                    cx="57"
                    cy="89"
                    rx="7.5"
                    ry="4.2"
                    fill={palette.cheek}
                    opacity={effectiveMood === 'celebrating' || effectiveMood === 'waving' ? 0.72 : 0.45}
                  />
                  <ellipse
                    cx="103"
                    cy="89"
                    rx="7.5"
                    ry="4.2"
                    fill={palette.cheek}
                    opacity={effectiveMood === 'celebrating' || effectiveMood === 'waving' ? 0.72 : 0.45}
                  />

                  {/* === FRONT HAIR / CAP LAYER === */}
                  {costume === 'default' && (
                    /* Warm terracotta-auburn swept bangs */
                    <g>
                      <path
                        d="M44 62 C44 37, 60 28, 84 28 C108 28, 118 40, 116 62 C108 51, 96 47, 82 50 C68 53, 56 50, 44 62 Z"
                        fill={palette.hair}
                      />
                      <path
                        d="M72 30 Q84 22 94 31"
                        fill="none"
                        stroke={palette.hairAccent}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </g>
                  )}

                  {costume === 'barista' && (
                    /* Stylish dark wavy hair + crisp café barista cap */
                    <g>
                      <path
                        d="M44 60 C44 40, 58 34, 80 34 C102 34, 116 40, 116 60 C106 52, 92 50, 80 52 C68 50, 54 52, 44 60 Z"
                        fill={palette.hair}
                      />
                      {/* Barista cap */}
                      <path d="M48 45 C50 24, 110 24, 112 45 Z" fill={palette.outfit} />
                      <rect x="44" y="42" width="76" height="8" rx="4" fill="#1B1715" />
                      <circle cx="80" cy="34" r="3" fill="#F2B632" />
                    </g>
                  )}

                  {costume === 'doctor' && (
                    /* Neat silver-streaked hair */
                    <g>
                      <path
                        d="M44 62 C43 37, 58 29, 80 29 C102 29, 117 37, 116 62 C110 50, 96 47, 80 47 C64 47, 50 50, 44 62 Z"
                        fill={palette.hair}
                      />
                      <path
                        d="M47 52 Q52 44 60 46"
                        fill="none"
                        stroke={palette.hairAccent}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M113 52 Q108 44 100 46"
                        fill="none"
                        stroke={palette.hairAccent}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </g>
                  )}

                  {costume === 'interview' && (
                    /* Sleek parted dark bob bangs */
                    <path
                      d="M44 64 C44 36, 58 28, 80 28 C102 28, 116 36, 116 64 C106 54, 92 48, 76 47 C64 52, 54 56, 44 64 Z"
                      fill={palette.hair}
                    />
                  )}

                  {costume === 'traveler' && (
                    /* Center-parted warm grey-brown hair */
                    <path
                      d="M44 62 C44 38, 58 32, 80 32 C102 32, 116 38, 116 62 C106 50, 92 47, 80 51 C68 47, 54 50, 44 62 Z"
                      fill={palette.hair}
                    />
                  )}

                  {costume === 'scholar' && (
                    /* Trendy dramatic side-swept hair swoop (inspired by reference row 2 col 2!) */
                    <path
                      d="M44 58 C44 35, 62 24, 90 25 C112 26, 124 42, 118 68 C110 58, 96 48, 74 49 C60 50, 50 54, 44 58 Z"
                      fill={palette.hair}
                    />
                  )}

                  {/* === EXPRESSIVE FLAT EYEBROWS === */}
                  <motion.path
                    d="M57 54 Q66 51 74 54"
                    fill="none"
                    stroke={palette.hair}
                    strokeWidth="4"
                    strokeLinecap="round"
                    animate={{
                      y:
                        effectiveMood === 'listening' || effectiveMood === 'celebrating'
                          ? -3
                          : effectiveMood === 'speaking' && activeViseme === 'wide'
                            ? -2
                            : effectiveMood === 'thinking'
                              ? 1.5
                              : 0,
                      rotate:
                        effectiveMood === 'encouraging'
                          ? -14
                          : effectiveMood === 'thinking'
                            ? 8
                            : 0,
                    }}
                    style={{ transformOrigin: '66px 54px' }}
                    transition={prefersReduced ? instant : SNAPPY_SPRING}
                  />
                  <motion.path
                    d="M86 54 Q94 51 103 54"
                    fill="none"
                    stroke={palette.hair}
                    strokeWidth="4"
                    strokeLinecap="round"
                    animate={{
                      y:
                        effectiveMood === 'thinking'
                          ? -5
                          : effectiveMood === 'listening' || effectiveMood === 'celebrating'
                            ? -3
                            : effectiveMood === 'speaking' && activeViseme === 'wide'
                              ? -2
                              : 0,
                      rotate:
                        effectiveMood === 'encouraging'
                          ? 14
                          : effectiveMood === 'thinking'
                            ? -12
                            : 0,
                    }}
                    style={{ transformOrigin: '94px 54px' }}
                    transition={prefersReduced ? instant : SNAPPY_SPRING}
                  />

                  {/* === ICONIC DUOLINGO OVERSIZED WHITE OVAL EYES === */}
                  {isBlinking ? (
                    <g fill="none" stroke="#1E1B1A" strokeWidth="3.8" strokeLinecap="round">
                      <path d="M56 74 Q67 80 77 74" />
                      <path d="M83 74 Q93 80 104 74" />
                    </g>
                  ) : (
                    <g>
                      {/* Oversized touching white oval eyes */}
                      <ellipse cx="67" cy="73" rx="12.5" ry="14.5" fill="#FFFFFF" />
                      <ellipse cx="93" cy="73" rx="12.5" ry="14.5" fill="#FFFFFF" />

                      {showStarryEyes ? (
                        /* Starry sparkling Duolingo eyes (like reference row 2 col 1 & row 3 col 2!) */
                        <g>
                          <circle cx="67" cy="73.5" r="9.2" fill="#1C1A19" />
                          <circle cx="93" cy="73.5" r="9.2" fill="#1C1A19" />
                          {/* 4-point white sparkle stars */}
                          <path
                            d="M64 68 L65.2 71.2 L68.4 72.4 L65.2 73.6 L64 76.8 L62.8 73.6 L59.6 72.4 L62.8 71.2 Z"
                            fill="#FFFFFF"
                          />
                          <circle cx="71" cy="77.5" r="1.8" fill="#FFFFFF" />
                          <path
                            d="M90 68 L91.2 71.2 L94.4 72.4 L91.2 73.6 L90 76.8 L88.8 73.6 L85.6 72.4 L88.8 71.2 Z"
                            fill="#FFFFFF"
                          />
                          <circle cx="97" cy="77.5" r="1.8" fill="#FFFFFF" />
                        </g>
                      ) : (
                        /* Glossy dark pupils with crisp catchlights & pointer/mood tracking */
                        <motion.g
                          animate={pupilOffset}
                          transition={prefersReduced ? instant : SNAPPY_SPRING}
                        >
                          <ellipse
                            cx="67"
                            cy="73.5"
                            rx={effectiveMood === 'listening' ? 6.8 : 6}
                            ry={effectiveMood === 'listening' ? 8.4 : 7.6}
                            fill="#1C1A19"
                          />
                          <circle cx="64.5" cy="69.8" r="2.3" fill="#FFFFFF" />
                          <circle cx="69.5" cy="76.2" r="1.1" fill="#FFFFFF" />

                          <ellipse
                            cx="93"
                            cy="73.5"
                            rx={effectiveMood === 'listening' ? 6.8 : 6}
                            ry={effectiveMood === 'listening' ? 8.4 : 7.6}
                            fill="#1C1A19"
                          />
                          <circle cx="90.5" cy="69.8" r="2.3" fill="#FFFFFF" />
                          <circle cx="95.5" cy="76.2" r="1.1" fill="#FFFFFF" />
                        </motion.g>
                      )}
                    </g>
                  )}

                  {/* === FLAT GEOMETRIC GLASSES (Doctor, Traveler, Scholar) === */}
                  {palette.glasses && (
                    <g fill="none" stroke={palette.glasses} strokeWidth="3.2" strokeLinecap="round">
                      <circle cx="66" cy="74" r="14.2" fill="#FFFFFF" fillOpacity="0.14" />
                      <circle cx="94" cy="74" r="14.2" fill="#FFFFFF" fillOpacity="0.14" />
                      <path d="M80.2 73.5 L79.8 73.5" />
                      <path d="M51.8 72 L46 70" />
                      <path d="M108.2 72 L114 70" />
                    </g>
                  )}

                  {/* === CUTE CURVED NOSE === */}
                  <path
                    d="M77.5 84.5 Q80 88.5 82.5 84.5"
                    fill="none"
                    stroke={palette.skinShadow}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* === GERMAN PHONEME-TO-VISEME 2D MOUTH === */}
                  {effectiveMood === 'speaking' ? (
                    <g>
                      {activeViseme === 'wide' && (
                        /* A / Ä / E / I → wide open smile with coral tongue */
                        <g>
                          <path d="M70 95 Q80 107.5 90 95 Z" fill="#3B1A1A" />
                          <path d="M74 101 Q80 105.5 86 101 Q80 99 74 101 Z" fill="#EA7B6B" />
                        </g>
                      )}
                      {activeViseme === 'round' && (
                        /* O / Ö / U / Ü → crisp rounded 'O' shape */
                        <ellipse cx="80" cy="99" rx="5.6" ry="6.6" fill="#3B1A1A" />
                      )}
                      {activeViseme === 'closed' && (
                        /* B / M / P → bilabial closed pressed lips */
                        <path
                          d="M72 98 L88 98"
                          fill="none"
                          stroke="#3B1A1A"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      )}
                      {activeViseme === 'tuck' && (
                        /* F / V / W → subtle lower-lip tuck + upper teeth peek */
                        <g>
                          <rect x="74" y="95.5" width="12" height="3.2" rx="1.6" fill="#FFFFFF" />
                          <path
                            d="M73 99 Q80 101.5 87 99"
                            fill="none"
                            stroke="#3B1A1A"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                        </g>
                      )}
                      {activeViseme === 'sibilant' && (
                        /* S / Z / ß / SCH → narrow teeth-close pill */
                        <g>
                          <rect x="71.5" y="95" width="17" height="6.2" rx="3.1" fill="#3B1A1A" />
                          <rect x="73.5" y="96.2" width="13" height="2.6" rx="1.3" fill="#FFFFFF" />
                        </g>
                      )}
                      {activeViseme === 'rest' && (
                        <path
                          d="M74 97 Q80 101 86 97"
                          fill="none"
                          stroke="#3B1A1A"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      )}
                    </g>
                  ) : effectiveMood === 'celebrating' ? (
                    /* Big joyful beaming open smile */
                    <g>
                      <path d="M68 94.5 Q80 109.5 92 94.5 Z" fill="#3B1A1A" />
                      <path d="M73 102 Q80 107 87 102 Q80 100 73 102 Z" fill="#EA7B6B" />
                    </g>
                  ) : effectiveMood === 'waving' ? (
                    /* Warm happy open greeting smile */
                    <g>
                      <path d="M71 95 Q80 105.5 89 95 Z" fill="#3B1A1A" />
                      <path d="M75 101 Q80 104 85 101" fill="none" stroke="#EA7B6B" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                  ) : effectiveMood === 'thinking' ? (
                    /* Cute pondering side-mouth */
                    <path
                      d="M75 98.5 Q81 96 86 98.5"
                      fill="none"
                      stroke="#3B1A1A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  ) : effectiveMood === 'encouraging' ? (
                    /* Reassuring warm gentle smile */
                    <path
                      d="M72 96.5 Q80 102.5 88 96.5"
                      fill="none"
                      stroke="#3B1A1A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  ) : (
                    /* Calm friendly Duolingo half-smile */
                    <path
                      d="M73 96.5 Q80 102 87 96.5"
                      fill="none"
                      stroke="#3B1A1A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Subtle thinking sweat/thought cue (inspired by reference row 1 col 3!) */}
                  {effectiveMood === 'thinking' && (
                    <motion.path
                      d="M119 52 C119 52, 124 59, 124 62.5 C124 65.5, 121.8 67.5, 119 67.5 C116.2 67.5, 114 65.5, 114 62.5 C114 59, 119 52, 119 52 Z"
                      fill="#7DD3FC"
                      animate={prefersReduced ? undefined : { y: [0, 3, 0], opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                </motion.g>

                {/* Subtle warm greeting sparkles when mood === 'waving' (pure bust, zero floating limbs) */}
                {effectiveMood === 'waving' && (
                  <motion.g
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { scale: [0.92, 1.08, 0.92], opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '24px 32px' }}
                  >
                    <path
                      d="M22 26 L24 20 L26 26 L32 28 L26 30 L24 36 L22 30 L16 28 Z"
                      fill="#F2B632"
                    />
                    <circle cx="136" cy="30" r="3" fill="#2E6F52" opacity="0.7" />
                  </motion.g>
                )}

                {/* Floating Flat Confetti Stars when mood === 'celebrating' */}
                {effectiveMood === 'celebrating' && (
                  <motion.g
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { y: [0, -3.5, 0], scale: [0.95, 1.08, 0.95] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '80px 26px' }}
                  >
                    <path
                      d="M22 24 L24.5 16 L27 24 L35 26.5 L27 29 L24.5 37 L22 29 L14 26.5 Z"
                      fill="#F2B632"
                    />
                    <path
                      d="M135 22 L137 16 L139 22 L145 24 L139 26 L137 32 L135 26 L129 24 Z"
                      fill="#2E6F52"
                    />
                    <circle cx="140" cy="46" r="3.5" fill="#EA7B6B" />
                    <circle cx="20" cy="48" r="3" fill="#2E6F52" />
                  </motion.g>
                )}
              </motion.g>
            </g>
          </svg>
        </div>

        {/* Live Voice-Synced Equalizer Pill while Speaking */}
        {effectiveMood === 'speaking' && (
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -bottom-1.5 left-1/2 flex -translate-x-1/2 items-end gap-[3px] rounded-full border border-warning/40 bg-card/95 px-2.5 py-1 shadow-sm backdrop-blur-xs',
              responsiveStage && 'hidden lg:flex',
              !responsiveStage && size === 'sm' && 'hidden',
            )}
          >
            {eqHeights.map((barHeight, idx) => (
              <motion.span
                key={idx}
                className="w-[3px] rounded-full bg-warning"
                animate={{ height: prefersReduced ? 10 : barHeight }}
                transition={{ duration: 0.1, ease: 'easeOut' }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Editorial Speech Bubble */}
      {message && (
        <div
          className={cn(
            'min-w-0 flex-1 rounded-2xl border px-3.5 py-2.5 text-sm leading-snug transition-colors',
            responsiveStage && 'lg:w-full lg:max-w-sm lg:flex-none lg:px-4 lg:py-3 lg:leading-relaxed',
            isStaticStage && 'w-full max-w-sm flex-none px-4 py-3 leading-relaxed',
            effectiveMood === 'celebrating'
              ? 'border-success/35 bg-success/10 text-foreground'
              : effectiveMood === 'encouraging'
                ? 'border-warning/35 bg-warning/10 text-foreground'
                : 'border-border bg-card text-foreground',
          )}
        >
          <div
            className={cn(
              'mb-0.5 flex items-center gap-2',
              responsiveStage && 'lg:mb-1 lg:justify-center',
              isStaticStage && 'mb-1 justify-center',
            )}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {label}
            </span>
            {effectiveMood === 'speaking' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-warning">
                <span className="size-1.5 rounded-full bg-warning" />
                Speaking
              </span>
            )}
            {effectiveMood === 'listening' && isMicRecording && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-warning">
                <span className="size-1.5 rounded-full bg-warning" />
                Listening
              </span>
            )}
          </div>
          <p className="text-foreground/90">{message}</p>
        </div>
      )}
    </div>
  )
}
