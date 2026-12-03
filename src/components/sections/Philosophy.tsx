import { useRef } from 'react'
import { Leaf, Sun, Landmark } from 'lucide-react'
import { PlotScene } from '../art/Scenes'
import { Mandala } from '../art/pieces'
import { Media } from '../ui/Media'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { gsap, SplitText, useGSAP, MOTION_OK } from '../../lib/gsap'

const pillars = [
  { icon: Leaf, title: 'Nature', body: 'Greenery is the heart of the vision, never an afterthought.' },
  { icon: Sun, title: 'Serenity', body: 'Open sky, soft light and a pace that lets you breathe.' },
  { icon: Landmark, title: 'Heritage', body: 'Timeless Indian values of living in harmony with the land.' },
]

export function Philosophy() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // The lead sentence reads itself in, word by word, as you scroll through it.
        const split = SplitText.create('.ph-lead', { type: 'words' })
        gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.ph-lead', start: 'top 82%', end: 'bottom 48%', scrub: true } })

        // Images settle into place: a slow push-in plus counter-drifting layers.
        gsap.fromTo('.ph-arch-img', { scale: 1.32, yPercent: 6 }, { scale: 1, yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.ph-arch', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.fromTo('.ph-arch', { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.fromTo('.ph-lotus', { y: -30 }, { y: 70, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.to('.ph-mandala', { rotate: 40, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
        return () => split.revert()
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="philosophy" ref={ref} className="relative overflow-hidden bg-ivory py-28 md:py-44">
      <Mandala className="ph-mandala pointer-events-none absolute -right-48 -top-40 h-[44rem] w-[44rem] opacity-[0.22]" stroke="#c5a15b" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="The Philosophy" lines={['Rooted in Nature.', <em key="e" className="text-forest-700">Inspired by Divinity.</em>]} />

          <Reveal delay={200}>
            <p className="ph-lead font-display mt-10 max-w-2xl text-3xl italic leading-snug text-forest-900 md:text-4xl">
              In the old language of India, an <span className="font-deva not-italic text-earth" lang="hi">उपवन</span> is a grove — a garden planted for stillness.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-8 max-w-xl leading-[1.85] text-charcoal/80">
              It was a place to walk slowly, to sit beneath old trees and listen. Upvan Park takes that idea as its compass. Land, to us, is more than a boundary and a
              number — it is where a family’s days will unfold, and it should feel quietly alive: held by greenery, open sky and the unhurried rhythm of nature.
            </p>
          </Reveal>

          <ul className="mt-14 grid max-w-2xl gap-x-10 gap-y-10 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={150 + i * 120}>
                <span className="rule-draw mb-6 w-full" data-visible="true" aria-hidden="true" />
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.3} aria-hidden="true" />
                <h3 className="font-display mt-4 text-2xl text-forest-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <Reveal variant="clip" className="relative">
            <div className="ph-arch relative aspect-[3/4.1] overflow-hidden rounded-t-full bg-forest-900">
              <div className="ph-arch-img absolute inset-0 will-change-transform">
                <Media slot="philosophy" alt="A banyan tree in golden light" art={<PlotScene tone="canopy" />} />
              </div>
              <div className="jaali absolute inset-0 opacity-[0.16] mix-blend-screen" aria-hidden="true" />
            </div>
            <div className="pointer-events-none absolute -inset-3 rounded-t-full border border-gold/50" aria-hidden="true" />
          </Reveal>

          <Reveal variant="scale" delay={500} className="absolute -bottom-10 -left-4 hidden w-44 md:block lg:-left-14 lg:w-56">
            <div className="ph-lotus relative aspect-square overflow-hidden rounded-full border-[6px] border-ivory shadow-2xl shadow-forest-950/25">
              <Media slot="philosophyLotus" alt="Lotus pond at sunrise" art={<PlotScene tone="meadow" />} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
