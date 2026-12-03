export const INTRO_READY_EVENT = 'upvan:intro-ready'

/** Marks the preloader hand-off. Hero choreography listens for it. */
export function announceIntroReady() {
  document.body.classList.add('is-ready')
  window.dispatchEvent(new Event(INTRO_READY_EVENT))
}

/** Runs `cb` once the preloader has handed over (immediately if it already has). */
export function whenIntroReady(cb: () => void) {
  if (document.body.classList.contains('is-ready')) {
    cb()
    return () => {}
  }
  window.addEventListener(INTRO_READY_EVENT, cb, { once: true })
  return () => window.removeEventListener(INTRO_READY_EVENT, cb)
}
