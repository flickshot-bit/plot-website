import { useEffect, type RefObject } from 'react'

/**
 * Perspective tilt for a card. Sets --rx / --ry (degrees) and --px / --py (-1..1) on the
 * element and toggles `.is-active` while engaged. Mouse: follows the cursor on hover.
 * Touch: follows the finger while it is down (until the browser takes over for scrolling),
 * then eases back. The visual response lives entirely in CSS.
 */
export function useTilt(ref: RefObject<HTMLElement | null>, max = 7) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let px = 0
    let py = 0
    const apply = () => {
      raf = 0
      el.style.setProperty('--px', px.toFixed(3))
      el.style.setProperty('--py', py.toFixed(3))
      el.style.setProperty('--rx', (-py * max).toFixed(2) + 'deg')
      el.style.setProperty('--ry', (px * max).toFixed(2) + 'deg')
    }
    const point = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const enter = (e: PointerEvent) => { el.classList.add('is-active'); point(e) }
    const leave = () => {
      el.classList.remove('is-active')
      px = py = 0
      if (!raf) raf = requestAnimationFrame(apply)
    }

    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', point)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', enter)
    el.addEventListener('pointerup', leave)
    el.addEventListener('pointercancel', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', point)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointerdown', enter)
      el.removeEventListener('pointerup', leave)
      el.removeEventListener('pointercancel', leave)
    }
  }, [ref, max])
}
