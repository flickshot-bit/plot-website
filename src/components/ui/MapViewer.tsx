import { useCallback, useEffect, useRef, useState } from 'react'
import { ExternalLink, LocateFixed, MapPin, Minus, Plus } from 'lucide-react'

interface Props {
  src: string
  alt: string
  /** Natural size of the image, used for its aspect ratio and for how far it can be zoomed before going soft. */
  width: number
  height: number
  /** Where the project sits on the image, as fractions (0..1). Plans have no pin and open on their centre. */
  pin?: { x: number; y: number }
  title: string
  place: string
  caption: string
  /** Small label above the title, and the word used in hints. */
  kicker?: string
  noun?: string
  /** Height of the window, as Tailwind classes; wide strips want a short one, tall plans a tall one. */
  heightClass?: string
  /** Colour behind the image where it does not reach the edges. */
  surface?: string
  /** Draw the compass (north is up). */
  compass?: boolean
  /** Where a plan opens, and how far in, when it has no pin. */
  focus?: { x: number; y: number; zoom?: number }
  /** Named places on the image. Each is a marker on the map and a pill below it that flies the map there. */
  hotspots?: { x: number; y: number; label: string }[]
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/**
 * A location map you can actually move around, not a picture:
 *  - scroll (wheel or trackpad) over it to pan; at an edge the page scrolls on, and while the page is mid-scroll
 *    the map never grabs the wheel. Ctrl/Cmd + scroll zooms.
 *  - drag to pan, with momentum (touch screens drag sideways so the page can still scroll).
 *  - the plate leans back as it scrolls into view and settles flat in the middle of the screen, tilts toward the
 *    pointer, and catches a moving glare, so it reads as a physical map plate.
 * It flies in from the full view to the project's pin, which keeps a gold ping on it. The frame, compass and
 * controls are drawn on top and drift against the map for depth, so they stay crisp while the map moves.
 */
export function MapViewer({ src, alt, width, height, pin, title, place, caption, kicker = 'Location map', noun = 'map', heightClass = 'h-[26rem] sm:h-[32rem] lg:h-[40rem]', surface = 'bg-[#cfe3d2]', compass = true, focus, hotspots }: Props) {
  const at = pin ?? focus ?? { x: 0.5, y: 0.5 }
  const [active, setActive] = useState<number | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const plate = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [hint, setHint] = useState(true)
  const [fine] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const aspect = width / height

  // All motion state lives in a ref: it changes every frame and React never needs to see it.
  const m = useRef({
    s: 1, ts: 1, ox: 0, oy: 0, tox: 0, toy: 0, vx: 0, vy: 0, hx: 0, hy: 0, htx: 0, hty: 0,
    at: { x: 0.5, y: 0.5 }, follow: true, dragging: false, touchDrag: false, lastX: 0, lastY: 0,
    rx: 0, ry: 0, tilt: 0, hoverRx: 0, hoverRy: 0, trx: 0,
    W: 0, H: 0, Wb: 0, def: 1.4, max: 3, raf: 0, seen: false, lastScroll: 0,
    reduced: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  })

  const frame = useCallback(() => {
    const v = m.current
    v.raf = 0
    const k = v.reduced ? 1 : 0.1
    const Sw0 = v.Wb * v.s
    v.s += (v.ts - v.s) * k
    const Sw = v.Wb * v.s
    const Sh = Sw / aspect
    const minX = v.W - Sw
    const minY = v.H - Sh

    if (v.follow) {
      v.tox = clamp(v.W / 2 - v.at.x * Sw, minX, 0)
      v.toy = clamp(v.H / 2 - v.at.y * Sh, minY, 0)
    } else {
      // Zoom about whatever is at the centre of the window.
      if (Sw !== Sw0) {
        const fx = (v.W / 2 - v.tox) / Sw0
        const fy = (v.H / 2 - v.toy) / (Sw0 / aspect)
        v.tox = v.W / 2 - fx * Sw
        v.toy = v.H / 2 - fy * Sh
      }
      if (!v.dragging) {
        v.tox += v.vx
        v.toy += v.vy
        v.vx *= 0.93
        v.vy *= 0.93
        if (Math.abs(v.vx) < 0.05) v.vx = 0
        if (Math.abs(v.vy) < 0.05) v.vy = 0
      }
      if (v.tox > 0 || v.tox < minX) v.vx = 0
      if (v.toy > 0 || v.toy < minY) v.vy = 0
      v.tox = clamp(v.tox, minX, 0)
      v.toy = clamp(v.toy, minY, 0)
    }

    v.hx += (v.htx - v.hx) * 0.08
    v.hy += (v.hty - v.hy) * 0.08
    const gx = clamp(v.tox + v.hx, minX, 0)
    const gy = clamp(v.toy + v.hy, minY, 0)
    v.ox += (gx - v.ox) * k
    v.oy += (gy - v.oy) * k

    v.trx = v.tilt + v.hoverRx
    v.rx += (v.trx - v.rx) * 0.1
    v.ry += (v.hoverRy - v.ry) * 0.1

    const el = stage.current
    if (el) {
      el.style.width = `${Sw}px`
      el.style.height = `${Sh}px`
      el.style.transform = `translate3d(${v.ox.toFixed(1)}px, ${v.oy.toFixed(1)}px, 0)`
    }
    if (plate.current) plate.current.style.transform = `rotateX(${v.rx.toFixed(2)}deg) rotateY(${v.ry.toFixed(2)}deg)`
    if (box.current) {
      box.current.style.setProperty('--fx', (v.hx * 0.1).toFixed(2))
      box.current.style.setProperty('--fy', (v.hy * 0.1).toFixed(2))
    }

    const moving =
      v.dragging ||
      Math.abs(v.ts - v.s) > 0.001 || Math.abs(gx - v.ox) > 0.3 || Math.abs(gy - v.oy) > 0.3 ||
      v.vx !== 0 || v.vy !== 0 || Math.abs(v.hx - v.htx) > 0.3 || Math.abs(v.hy - v.hty) > 0.3 ||
      Math.abs(v.trx - v.rx) > 0.02 || Math.abs(v.hoverRy - v.ry) > 0.02
    if (moving) v.raf = requestAnimationFrame(frame)
  }, [aspect])

  const kick = useCallback(() => {
    if (!m.current.raf) m.current.raf = requestAnimationFrame(frame)
  }, [frame])

  const measure = useCallback(() => {
    const el = box.current
    if (!el) return
    const v = m.current
    v.W = el.clientWidth
    v.H = el.clientHeight
    v.Wb = Math.max(v.W, v.H * aspect)
    // A map opens zoomed in on its pin. A plan opens on the whole drawing and can zoom to its native detail.
    v.def = pin ? clamp(width / v.Wb, 1.25, 1.7) : focus?.zoom ?? 1
    v.max = pin ? clamp((width * 1.6) / v.Wb, v.def, v.def * 2.2) : Math.max(2.2, (width * 1.1) / v.Wb)
    if (v.seen) v.ts = clamp(v.ts, 1, v.max)
    kick()
  }, [aspect, width, pin, focus?.zoom, kick])

  /** The plate leans back while it enters from below, stands flat mid-screen, and leans forward as it leaves. */
  const updateScroll = useCallback(() => {
    const el = root.current
    if (!el) return
    const v = m.current
    if (v.reduced) return
    const r = el.getBoundingClientRect()
    const vh = window.innerHeight
    const p = clamp((vh - r.top) / (vh + r.height), 0, 1)
    v.tilt = (0.5 - p) * 20
    kick()
  }, [kick])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const v = m.current
    v.at = { x: at.x, y: at.y }
    measure()
    // Start zoomed all the way out; the fly-in to the pin begins when the map scrolls into view.
    v.s = 1
    v.ts = 1
    v.follow = true
    frame()
    updateScroll()

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || v.seen) return
      v.seen = true
      v.ts = v.def
      kick()
    }, { threshold: 0.3 })
    io.observe(el)
    const ro = new ResizeObserver(measure)
    ro.observe(el)

    // The page scrolls inside a fixed overlay, so listen to every scroller (scroll does not bubble: capture it).
    const onScroll = () => { v.lastScroll = performance.now(); updateScroll() }
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    window.addEventListener('resize', updateScroll)

    const onWheel = (e: WheelEvent) => {
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? v.H : 1
      let dx = e.deltaX * unit
      let dy = e.deltaY * unit
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault()
        v.ts = clamp(v.ts * Math.exp(-dy * 0.01), 1, v.max)
        v.follow = false
        setHint(false)
        kick()
        return
      }
      // While the page itself is scrolling, the map must not steal the wheel.
      if (performance.now() - v.lastScroll < 220) return
      const Sw = v.Wb * v.s
      if ((e.shiftKey || Sw / aspect - v.H < 1) && dx === 0) { dx = dy; dy = 0 }
      const minX = v.W - Sw
      const minY = v.H - Sw / aspect
      const baseX = v.follow ? clamp(v.W / 2 - v.at.x * Sw, minX, 0) : v.tox
      const baseY = v.follow ? clamp(v.H / 2 - v.at.y * (Sw / aspect), minY, 0) : v.toy
      const nx = clamp(baseX - dx, minX, 0)
      const ny = clamp(baseY - dy, minY, 0)
      // At an edge, let the page take over instead of trapping the wheel.
      if (nx === baseX && ny === baseY) return
      e.preventDefault()
      v.follow = false
      v.tox = nx
      v.toy = ny
      v.vx = v.vy = 0
      setHint(false)
      kick()
    }
    el.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', updateScroll)
      el.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(v.raf)
    }
  }, [measure, frame, kick, updateScroll, aspect, at.x, at.y])

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const v = m.current
    // Settle whatever is moving, then take over from where the map currently is.
    if (v.follow) { v.tox = v.ox; v.toy = v.oy; v.follow = false }
    v.dragging = true
    v.touchDrag = e.pointerType !== 'mouse'
    v.lastX = e.clientX
    v.lastY = e.clientY
    v.vx = v.vy = 0
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    setHint(false)
    kick()
  }

  const onMove = (e: React.PointerEvent) => {
    const v = m.current
    const el = box.current!
    if (v.dragging) {
      const dx = e.clientX - v.lastX
      const dy = v.touchDrag ? 0 : e.clientY - v.lastY
      v.lastX = e.clientX
      v.lastY = e.clientY
      v.tox += dx
      v.toy += dy
      v.vx = v.vx * 0.5 + dx * 0.5
      v.vy = v.vy * 0.5 + dy * 0.5
      kick()
      return
    }
    if (e.pointerType !== 'mouse' || v.reduced) return
    const r = el.getBoundingClientRect()
    const px = clamp((e.clientX - r.left) / r.width, 0, 1)
    const py = clamp((e.clientY - r.top) / r.height, 0, 1)
    // Depth cues: a slight parallax slide of the map, a lean toward the pointer and a glare that follows it.
    v.htx = -(px - 0.5) * 70
    v.hty = -(py - 0.5) * 44
    v.hoverRy = (px - 0.5) * 7
    v.hoverRx = -(py - 0.5) * 5
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
    el.style.setProperty('--ga', '1')
    kick()
  }

  const onUp = () => { m.current.dragging = false; kick() }

  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const v = m.current
    v.htx = v.hty = v.hoverRx = v.hoverRy = 0
    box.current?.style.setProperty('--ga', '0')
    kick()
  }

  const zoom = (f: number) => {
    const v = m.current
    v.ts = clamp(v.ts * f, 1, v.max)
    v.follow = false
    setHint(false)
    kick()
  }
  const recentre = () => {
    const v = m.current
    v.at = { x: at.x, y: at.y }
    v.follow = true
    v.ts = v.def
    v.vx = v.vy = 0
    setActive(null)
    kick()
  }
  /** Fly the map to a named place: zoom in on it and let the follow logic glide there. */
  const flyTo = (i: number) => {
    const v = m.current
    const h = hotspots?.[i]
    if (!h) return
    v.at = { x: h.x, y: h.y }
    v.follow = true
    v.ts = clamp(Math.max(v.def * 1.5, 1.8), 1, v.max)
    v.vx = v.vy = 0
    setActive(i)
    setHint(false)
    kick()
  }
  const onKey = (e: React.KeyboardEvent) => {
    const v = m.current
    const pan = (dx: number, dy: number) => {
      if (v.follow) { v.tox = v.ox; v.toy = v.oy; v.follow = false }
      v.tox += dx
      v.toy += dy
    }
    const keys: Record<string, () => void> = {
      ArrowLeft: () => pan(90, 0),
      ArrowRight: () => pan(-90, 0),
      ArrowUp: () => pan(0, 90),
      ArrowDown: () => pan(0, -90),
      '+': () => zoom(1.25),
      '=': () => zoom(1.25),
      '-': () => zoom(0.8),
      Home: recentre,
    }
    const fn = keys[e.key]
    if (!fn) return
    e.preventDefault()
    fn()
    setHint(false)
    kick()
  }

  const btn = 'grid h-10 w-10 place-items-center rounded-full border border-gold/50 bg-forest-950/80 text-ivory backdrop-blur transition-colors hover:bg-gold hover:text-forest-950'
  const float = (mult: number) => ({ transform: `translate3d(calc(var(--fx, 0) * ${mult}px), calc(var(--fy, 0) * ${mult}px), 0)` })

  return (
    <figure className="mt-8">
      {/* Perspective stage; the plate inside it tilts. */}
      <div ref={root} style={{ perspective: '1600px' }}>
        {/* Mounted plate: a gold bezel, then the map window with its own hairline border. */}
        <div ref={plate} className="rounded-[1.9rem] bg-gradient-to-br from-gold-soft via-gold to-[#8e6e30] p-[7px] shadow-[0_40px_80px_-20px_rgba(6,32,24,0.5)]">
          <div
            ref={box}
            role="group"
            aria-label={`${title} ${noun}. Scroll or drag to move the ${noun}, Control and scroll to zoom, or use the arrow keys.`}
            tabIndex={0}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerLeave={onLeave}
            onKeyDown={onKey}
            className={`relative ${heightClass} touch-pan-y select-none overflow-hidden rounded-[1.5rem] ${surface} outline-none ring-1 ring-forest-950/60 focus-visible:ring-2 focus-visible:ring-gold ${fine ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            <div ref={stage} className="absolute left-0 top-0">
              <img src={src} alt={alt} width={width} height={height} decoding="async" draggable={false} className="block h-full w-full max-w-none" />
              {/* Gold ping on the project, positioned on the image itself so it travels with the map. */}
              {hotspots?.map((h, i) => (
                <button
                  key={h.label}
                  type="button"
                  onClick={() => flyTo(i)}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label={`Fly to ${h.label}`}
                  className="group/spot absolute z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none"
                  style={{ left: `${h.x * 100}%`, top: `${h.y * 100}%` }}
                >
                  <span className="map-ping absolute inset-0 rounded-full border border-gold" style={{ animationDelay: `${-i * 0.5}s` }} />
                  <span className={`relative h-[1.15rem] w-[1.15rem] rounded-full border-2 border-ivory ring-2 ring-forest-950/70 shadow-md shadow-black/50 transition-transform duration-300 group-hover/spot:scale-125 group-focus-visible/spot:scale-125 ${active === i ? 'scale-125 bg-ivory' : 'bg-gold'}`} />
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-forest-950/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ivory opacity-0 shadow-lg shadow-black/30 transition-opacity duration-300 group-hover/spot:opacity-100 group-focus-visible/spot:opacity-100">
                    {h.label}
                  </span>
                </button>
              ))}
              {pin && (
                <span className="pointer-events-none absolute" style={{ left: `${pin.x * 100}%`, top: `${pin.y * 100}%` }} aria-hidden="true">
                  <span className="map-ping absolute -left-5 -top-5 h-10 w-10 rounded-full border-2 border-gold" />
                  <span className="map-ping absolute -left-5 -top-5 h-10 w-10 rounded-full border border-gold" style={{ animationDelay: '-1.4s' }} />
                </span>
              )}
            </div>

            {/* Instrument layer: vignette, glare, ruler ticks, corner marks, compass, title and controls. */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_rgba(6,32,24,0.55)]" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-500"
              style={{ opacity: 'var(--ga, 0)', background: 'radial-gradient(520px circle at var(--gx, 50%) var(--gy, 30%), rgba(255,255,255,0.6), transparent 62%)' }}
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-forest-950/70 to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-950/80 to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-5 top-2 h-1.5 bg-[repeating-linear-gradient(90deg,rgba(245,240,229,0.55)_0_1px,transparent_1px_22px)]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-5 bottom-2 h-1.5 bg-[repeating-linear-gradient(90deg,rgba(245,240,229,0.55)_0_1px,transparent_1px_22px)]" aria-hidden="true" />
            {['left-3 top-3 border-l-2 border-t-2', 'right-3 top-3 border-r-2 border-t-2', 'left-3 bottom-3 border-b-2 border-l-2', 'right-3 bottom-3 border-b-2 border-r-2'].map((c) => (
              <span key={c} className={`pointer-events-none absolute h-6 w-6 border-gold/90 ${c}`} aria-hidden="true" />
            ))}

            {noun === 'plan' ? (
              // Plans are dense, so the label is a one-line pill that hides as little of the drawing as possible.
              <div className="pointer-events-none absolute left-7 top-6 flex items-center gap-2 rounded-full bg-forest-950/80 px-4 py-2 text-ivory backdrop-blur" style={float(1)}>
                <span className="eyebrow text-gold">{kicker}</span>
                <span className="text-ivory/40" aria-hidden="true">·</span>
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em]">{place}</span>
              </div>
            ) : (
              <div className="pointer-events-none absolute left-7 top-8 rounded-2xl bg-forest-950/80 px-4 py-3 text-ivory shadow-lg shadow-black/20 backdrop-blur" style={float(1)}>
                <p className="eyebrow text-gold">{kicker}</p>
                <p className="font-display mt-1 text-2xl leading-tight sm:text-3xl">{title}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-ivory/75">{place}</p>
              </div>
            )}

            {compass && (
            <svg viewBox="-50 -50 100 100" className="pointer-events-none absolute right-6 top-6 h-14 w-14 text-gold drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] sm:h-16 sm:w-16" style={float(1.8)} aria-hidden="true">
              <circle r="44" fill="rgba(6,32,24,0.7)" stroke="currentColor" strokeWidth="1.4" />
              <circle r="36" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.8" strokeDasharray="1 3" />
              <path d="M0 -34L7 0L0 34L-7 0Z" fill="currentColor" fillOpacity="0.35" />
              <path d="M0 -34L7 0H-7Z" fill="currentColor" />
              <path d="M-34 0L0 -6L34 0L0 6Z" fill="none" stroke="currentColor" strokeWidth="1" />
              <text y="-37" textAnchor="middle" fontSize="13" fontWeight="700" fill="#f5f0e5">N</text>
            </svg>
            )}

            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3" style={float(0.6)}>
              <p className={`pointer-events-none rounded-full bg-forest-950/80 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur transition-opacity duration-700 ${hint ? 'opacity-100' : 'opacity-0'}`}>
                {fine ? `Scroll or drag the ${noun} · Ctrl + scroll to zoom` : `Drag the ${noun} sideways`}
              </p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => zoom(0.8)} onPointerDown={(e) => e.stopPropagation()} aria-label="Zoom out" className={btn}><Minus className="h-4 w-4" aria-hidden="true" /></button>
                <button type="button" onClick={() => zoom(1.25)} onPointerDown={(e) => e.stopPropagation()} aria-label="Zoom in" className={btn}><Plus className="h-4 w-4" aria-hidden="true" /></button>
                <button type="button" onClick={recentre} onPointerDown={(e) => e.stopPropagation()} aria-label={pin ? 'Centre on the project' : 'Reset the view'} className={btn}><LocateFixed className="h-4 w-4" aria-hidden="true" /></button>
                <a href={src} target="_blank" rel="noreferrer" onPointerDown={(e) => e.stopPropagation()} aria-label="Open the full-size map in a new tab" className={btn}><ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {hotspots && (
        <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Places on the plan">
          <span className="eyebrow mr-1 text-earth">On the plan</span>
          {hotspots.map((h, i) => (
            <button
              key={h.label}
              type="button"
              onClick={() => flyTo(i)}
              aria-pressed={active === i}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${active === i ? 'border-gold bg-gold text-forest-950' : 'border-forest-900/25 text-forest-900 hover:border-gold hover:bg-forest-900 hover:text-ivory'}`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {h.label}
            </button>
          ))}
        </div>
      )}
      <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-charcoal/55">{caption}</figcaption>
    </figure>
  )
}
