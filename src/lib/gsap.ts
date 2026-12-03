import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText, useGSAP }

/** Motion preference + viewport conditions shared by every scroll choreography. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const DESKTOP_MOTION = `(min-width: 1024px) and ${MOTION_OK}`
export const TALL_MOTION = `(min-width: 768px) and (min-height: 640px) and ${MOTION_OK}`
