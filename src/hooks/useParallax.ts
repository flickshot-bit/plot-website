import { useEffect, type RefObject } from 'react'

/**
 * Drives the hero's depth with three CSS variables on `ref`:
 *   --mx / --my  smoothed pointer position, -1..1 (a slow idle sway on touch screens)
 *   --sy         scroll offset in px while the hero is on screen
 *   --hs         0..1 scroll progress through the hero
 * All layers read these in CSS, so JS touches exactly one element per frame and the
 * loop sleeps when nothing is moving or the hero is off-screen.
 */
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let sy = -1
    let raf = 0
    let visible = true

    const write = (name: string, v: number, digits = 3) => el.style.setProperty(name, v.toFixed(digits))

    const tick = (now: number) => {
      raf = 0
      if (!fine) {
        tx = Math.sin(now / 5200) * 0.55
        ty = Math.cos(now / 6800) * 0.3
      }
      cx += (tx - cx) * 0.055
      cy += (ty - cy) * 0.055
      write('--mx', cx)
      write('--my', cy)

      const h = el.offsetHeight || 1
      const y = Math.min(Math.max(window.scrollY, 0), h * 1.1)
      if (y !== sy) {
        sy = y
        write('--sy', y, 1)
        write('--hs', Math.min(y / h, 1))
      }

      const settling = Math.abs(tx - cx) > 0.0015 || Math.abs(ty - cy) > 0.0015
      if (visible && (settling || !fine)) raf = requestAnimationFrame(tick)
    }
    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(tick) }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      tx = (e.clientX / window.innerWidth) * 2 - 1
      ty = (e.clientY / window.innerHeight) * 2 - 1
      kick()
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() })
    io.observe(el)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    kick()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
    }
  }, [ref])
}
