import { lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { GoldParticles } from '../ui/GoldParticles'
import { Feather } from '../art/Feather'
import { PEACOCK_MODEL_URL } from '../../data/intro3d'
import { canUse3DIntro } from '../../lib/capability'

// Optional Three.js layer. The dynamic import keeps three.js out of the main bundle and out of the page
// entirely unless the capability gate passes.
const PeacockStage = lazy(() => import('../intro/PeacockStage'))

interface PreloaderProps {
  /** Fires as the feather mask is opening (T.reveal), so the hero choreography starts in sync. */
  onReveal: () => void
}

/**
 * The signature intro. `T` is the single source of truth: it feeds the CSS timeline (as
 * --t-* / --d-* custom properties on the root) AND the JS timers, so they cannot drift apart.
 * Seconds from mount:
 *    0 – 0.3  dark background, emerald glow, gold dust
 *  0.3 – 1.5  one iridescent feather enters and floats, settling centre screen, 
 *  1.5 – 3.1  the tail unfolds, staggered from the centre outward (real CSS 3D); the paintings fade out as it opens
 *  3.1 – 4.2  HOLD: the full tail and wordmark stay visible, swaying, light sweeping across
 *  4.2 – 5.2  cinematic transition: camera pushes into the feather eyes
 *    4.6      the fan-shaped feather mask starts opening
 *  4.8 – 5.7  hero revealed; the intro is removed only at 5.7 (never earlier)
 * Nothing below the wipe starts before `wipe`, and the hero choreography (onReveal) only
 * fires at `reveal`. "Skip intro" is always available.
 */
const T = {
  float: 0.3,
  dFloat: 1.2, // float -> 1.5
  unfold: 1.5,
  dUnfold: 1.1, // last feather finishes by ~3.1
  mark: 2.2,
  word: 2.4,
  tag: 3,
  hold: 3.1, // tail fully open; the hold lasts until `push`
  push: 4.2,
  dPush: 1,
  wipe: 4.6,
  dWipe: 1.1,
  reveal: 4.8,
  end: 5.7,
}

/** Flashback slides, shown in this order. Each one holds for SLIDE seconds. The CSS keyframes assume exactly two slides alternating. */
const slides = [
  { src: '/images/intro-art-krishna.jpg', pos: '50% 40%' },
  { src: '/images/intro-art.jpg', pos: '50% 50%' },
]
const SLIDE = 0.35

const timeline = {
  '--t-float': T.float, '--d-float': T.dFloat, '--t-unfold': T.unfold, '--d-unfold': T.dUnfold,
  '--t-mark': T.mark, '--t-word': T.word, '--t-tag': T.tag, '--t-hold': T.hold,
  '--t-push': T.push, '--d-push': T.dPush, '--d-wipe': T.dWipe,
  '--slide': `${SLIDE}s`, '--slides': slides.length,
} as CSSProperties

const COUNT = 19
const MID = (COUNT - 1) / 2
const feathers = Array.from({ length: COUNT }, (_, i) => {
  const k = Math.abs(i - MID)
  const side = i < MID ? -1 : 1
  return {
    i,
    k,
    angle: (i - MID) * 8,
    z: -k * 26,
    scale: 1 - k * 0.022,
    delay: T.unfold + k * 0.05 + (side > 0 ? 0.02 : 0),
    bright: 1 - k * 0.028,
    hue: ((i * 37) % 17) - 8,
    sway: 5.4 + ((i * 53) % 29) / 10,
    swayDelay: -((i * 31) % 40) / 10,
  }
})

export function Preloader({ onReveal }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const revealed = useRef(false)
  const [gone, setGone] = useState(false)
  // 3D is an overlay on top of the CSS intro, never a replacement: if it is off or fails, nothing changes.
  const [use3d, setUse3d] = useState(() => canUse3DIntro())
  const drop3d = useCallback((reason: unknown) => { console.warn('[intro] 3D layer disabled, using CSS intro', reason); setUse3d(false) }, [])
  const ready3d = useCallback(() => {}, [])

  useEffect(() => {
    document.body.classList.add('is-locked')
    const reveal = () => {
      if (revealed.current) return
      revealed.current = true
      onReveal()
    }
    const end = () => {
      document.body.classList.remove('is-locked')
      setGone(true)
    }
    const at = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

    // Same timers for everyone: reduced-motion users get a calmer (fade-only) intro, not a shorter one.
    at(() => root.current?.classList.add('is-wiping'), T.wipe * 1000)
    at(reveal, T.reveal * 1000)
    at(end, T.end * 1000)
    return () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
      document.body.classList.remove('is-locked')
    }
  }, [onReveal])

  if (gone) return null

  const skip = () => {
    const el = root.current
    if (!el || el.classList.contains('is-skip') || el.classList.contains('is-wiping')) return
    timers.current.forEach(clearTimeout)
    timers.current = []
    el.classList.add('is-skip')
    if (!revealed.current) { revealed.current = true; onReveal() }
    timers.current.push(window.setTimeout(() => { document.body.classList.remove('is-locked'); setGone(true) }, 800))
  }

  return (
    <div ref={root} role="status" aria-label="Loading Upvan Park" className="intro fixed inset-0 z-[100] overflow-hidden text-ivory" style={timeline}>
      <div className="intro-glow absolute inset-0" aria-hidden="true" />
      {/* A quick flashback of paintings behind the feather. They cycle fast and dissolve together as the tail unfolds (CSS, see .intro-art). */}
      <div className="intro-art absolute inset-0" aria-hidden="true">
        <div className="intro-art-slides absolute inset-0">
          {slides.map((sl, i) => (
            <img key={sl.src} src={sl.src} alt="" decoding="async" fetchPriority="high" className="intro-slide absolute inset-0 h-full w-full object-cover" style={{ objectPosition: sl.pos, animationDelay: `${i * SLIDE}s` } as CSSProperties} />
          ))}
        </div>
      </div>
      <GoldParticles className="intro-dust" count={64} />

      <div className="intro-stage absolute inset-0" aria-hidden="true">
        <div className="intro-cam">
          <div className="intro-tail">
            <div className="intro-bloom" />
            {feathers.map((f) => (
              <div
                key={f.i}
                className={`ft ${f.i === MID ? 'ft-hero' : ''}`}
                style={{ '--a': `${f.angle}deg`, '--z': `${f.z}px`, '--s': f.scale, '--d': `${f.delay}s`, '--b': f.bright, '--h': `${f.hue}deg`, '--k': f.k } as CSSProperties}
              >
                <div className="ft-sway" style={{ '--sw': `${f.sway}s`, '--sd': `${f.swayDelay}s` } as CSSProperties}>
                  <Feather className="h-full w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {use3d && (
        <div className="absolute inset-0" aria-hidden="true">
          <Suspense fallback={null}>
            <PeacockStage url={PEACOCK_MODEL_URL} onReady={ready3d} onError={drop3d} />
          </Suspense>
        </div>
      )}
      <div className="intro-sheen absolute inset-0" aria-hidden="true" />
      <div className="intro-vignette absolute inset-0" aria-hidden="true" />

      <div className="intro-brand absolute inset-x-0 top-[7%] flex flex-col items-center px-6 text-center md:top-[8%]">
        <img src="/images/upvan-park-luxury-lotus-logo.png" alt="Upvan Park — A Green Valley" className="w-[min(62vw,28rem)] object-contain" fetchPriority="high" />
      </div>

      <button type="button" onClick={skip} className="intro-skip eyebrow absolute bottom-6 right-6 z-10 px-3 py-2 text-ivory/60 transition-colors hover:text-ivory">
        Skip intro
      </button>
    </div>
  )
}
