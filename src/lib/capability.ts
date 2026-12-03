import { PEACOCK_MODEL_URL } from '../data/intro3d'

function hasWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    return !!gl
  } catch {
    return false
  }
}

/**
 * Gate for the Three.js intro layer. Anything doubtful answers `false`, in which case the
 * CSS/SVG intro simply runs alone: no model asked for, no three.js chunk downloaded.
 */
export function canUse3DIntro(): boolean {
  if (!PEACOCK_MODEL_URL) return false
  if (typeof window === 'undefined') return false
  const mq = (q: string) => window.matchMedia(q).matches
  if (mq('(prefers-reduced-motion: reduce)')) return false
  // Desktop-class pointer and viewport only; phones and tablets keep the CSS intro.
  if (!mq('(hover: hover) and (pointer: fine)') || window.innerWidth < 900) return false

  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return false
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false
  if (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency < 4) return false
  return hasWebGL2()
}
