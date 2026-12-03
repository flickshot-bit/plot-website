import { useRef } from 'react'
import { ChapterScene } from '../art/Scenes'
import { Media } from '../ui/Media'
import { ButtonLink } from '../ui/Button'
import { gsap, SplitText, useGSAP } from '../../lib/gsap'

const PIN_MOTION = '(min-width: 768px) and (min-height: 820px) and (prefers-reduced-motion: no-preference)'
const SOFT_MOTION = '(prefers-reduced-motion: no-preference)'

/**
 * The closing film. On large screens the section pins while the camera slowly pushes into
 * the landscape and the story reads itself in, paragraph by paragraph. On smaller screens
 * the same words reveal on scroll without pinning, so nothing is ever cut off.
 */
export function Belonging() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const build = (pinned: boolean) => {
        const section = ref.current!
        const head = SplitText.create('.bl-line > span', { type: 'chars' })
        const blocks = gsap.utils.toArray<HTMLElement>('.bl-story')
        const splits = blocks.map((b) => SplitText.create(b, { type: 'words' }))

        // Headline: characters rise as the section arrives.
        gsap.set(head.chars, { yPercent: 118, rotate: 3 })
        gsap.set('.bl-eyebrow', { autoAlpha: 0, y: 16 })
        gsap.to('.bl-eyebrow', { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 60%', once: true } })
        gsap.to(head.chars, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.03, ease: 'power4.out', scrollTrigger: { trigger: section, start: 'top 60%', once: true } })

        // The story and the call to action are scrubbed.
        splits.forEach((s) => gsap.set(s.words, { opacity: 0.12 }))
        gsap.set('.bl-cta', { autoAlpha: 0, y: 24 })
        const story = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
        splits.forEach((s, i) => story.to(s.words, { opacity: 1, stagger: 0.06, duration: 0.6 }, i * 0.9))
        story.to('.bl-cta', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, splits.length * 0.9 - 0.2)
        const camera = { scale: 1.32, yPercent: -4, ease: 'none' }

        if (pinned) {
          // Camera push and storytelling share one scrubbed, pinned timeline.
          const master = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: section, start: 'top top', end: '+=170%', pin: true, scrub: 1, anticipatePin: 1 },
          })
          master.fromTo('.bl-scene', { scale: 1.02, yPercent: 0 }, { ...camera, duration: story.duration() + 0.4 }, 0).add(story.paused(false), 0.2)
        } else {
          gsap.fromTo('.bl-scene', { scale: 1.02, yPercent: 0 }, { ...camera, scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } })
          gsap.to(story, { progress: 1, ease: 'none', scrollTrigger: { trigger: '.bl-text', start: 'top 80%', end: 'bottom 50%', scrub: 1 } })
        }
        return () => {
          head.revert()
          splits.forEach((s) => s.revert())
        }
      }
      mm.add(PIN_MOTION, () => build(true))
      mm.add(`${SOFT_MOTION} and (not ((min-width: 768px) and (min-height: 820px)))`, () => build(false))
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="belong" ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-950 py-28 text-ivory">
      <div className="absolute inset-x-0 -inset-y-[8%] -z-10">
        <div className="bl-scene absolute inset-0 will-change-transform">
          <Media slot="belong" alt="A winding path through open land towards a lone banyan at golden hour" art={<ChapterScene kind="belong" />} />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950 via-forest-950/10 to-forest-950/80" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/70 via-transparent to-transparent" aria-hidden="true" />

      <div className="bl-text mx-auto w-full max-w-7xl px-6">
        <div className="bl-eyebrow flex items-center gap-4">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <p className="eyebrow text-gold">A Place to Belong</p>
        </div>
        <h2 className="font-display mt-8 max-w-4xl text-6xl font-medium leading-[0.96] md:text-[8rem]">
          <span className="bl-line block overflow-hidden pb-[0.14em]"><span className="block">More Than Land.</span></span>
          <span className="bl-line -mt-[0.14em] block overflow-hidden pb-[0.14em]"><span className="block italic text-gold-soft">A Place to Belong.</span></span>
        </h2>

        <div className="mt-12 max-w-xl space-y-6 text-lg leading-[1.8] text-ivory/90">
          <p className="bl-story font-display text-3xl italic leading-snug text-ivory md:text-4xl">Every home begins as a feeling long before it becomes an address.</p>
          <p className="bl-story">A morning that opens slowly. Greenery within sight. Space to hear your own thoughts.</p>
          <p className="bl-story">That is the life Upvan Park hopes to hold for you — not just a plot of land, but a place that feels like yours.</p>
        </div>

        <div className="bl-cta mt-12">
          <ButtonLink href="#contact" variant="gold">Begin Your Journey</ButtonLink>
        </div>
      </div>
    </section>
  )
}
