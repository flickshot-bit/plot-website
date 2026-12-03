import { useEffect, useRef } from 'react'

interface Props {
  className?: string
  /** Particle count on desktop; roughly halved on small screens. */
  count?: number
}

/**
 * Drifting golden dust on a single canvas. Each mote is a pre-rendered glow sprite, so a
 * frame is just N drawImage calls. Pauses off-screen and in hidden tabs, skips entirely
 * under prefers-reduced-motion.
 */
export function GoldParticles({ className = '', count = 56 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const small = window.matchMedia('(max-width: 768px)').matches
    const n = small ? Math.round(count * 0.5) : count
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 32
    const sctx = sprite.getContext('2d')!
    const g = sctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    g.addColorStop(0, 'rgba(255,236,170,1)')
    g.addColorStop(0.25, 'rgba(235,196,110,0.55)')
    g.addColorStop(1, 'rgba(200,160,80,0)')
    sctx.fillStyle = g
    sctx.fillRect(0, 0, 32, 32)

    let w = 0
    let h = 0
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const motes = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 2 + Math.random() * 5,
      vy: 0.012 + Math.random() * 0.03,
      vx: (Math.random() - 0.5) * 0.01,
      ph: Math.random() * Math.PI * 2,
      tw: 0.6 + Math.random() * 1.4,
      a: 0.25 + Math.random() * 0.6,
    }))

    let raf = 0
    let last = 0
    let on = true
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const m of motes) {
        m.y -= m.vy * dt
        m.x += (m.vx + Math.sin(now / 2600 + m.ph) * 0.004) * dt
        if (m.y < -0.05) { m.y = 1.05; m.x = Math.random() }
        if (m.x < -0.05) m.x = 1.05
        if (m.x > 1.05) m.x = -0.05
        const tw = 0.55 + 0.45 * Math.sin(now / 1000 * m.tw + m.ph)
        ctx.globalAlpha = m.a * tw
        const s = m.r * 4
        ctx.drawImage(sprite, m.x * w - s / 2, m.y * h - s / 2, s, s)
      }
    }
    const start = () => { if (!raf && on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; on ? start() : stop() })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', resize)
    start()

    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', resize)
    }
  }, [count])

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />
}
