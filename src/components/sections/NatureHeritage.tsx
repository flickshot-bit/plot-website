import { useRef } from 'react'
import { ChapterScene, type ChapterKind } from '../art/Scenes'
import { Mandala } from '../art/pieces'
import { Media } from '../ui/Media'
import { MaskedLines, Reveal } from '../ui/Reveal'
import type { MediaSlot } from '../../data/media'
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from '../../lib/gsap'

interface Chapter {
  kind: ChapterKind
  slot: MediaSlot
  number: string
  kicker: string
  title: string
  body: string
  alt: string
}

const chapters: Chapter[] = [
  { kind: 'banyan', slot: 'banyan', number: 'I', kicker: 'The Elder Tree', title: 'Beneath the banyan, time slows.', body: 'Its roots reach down as its branches reach out — a living symbol of shelter, patience and continuity.', alt: 'An ancient banyan tree against a golden sunrise' },
  { kind: 'lotus', slot: 'lotus', number: 'II', kicker: 'Rising Clear', title: 'The lotus opens to the morning.', body: 'Born from still water, it stands for purity, peace and quiet prosperity — unmarked by the mud it grows from.', alt: 'Lotus flowers on a still pond at dusk' },
  { kind: 'heritage', slot: 'heritage', number: 'III', kicker: 'Built on Memory', title: 'Architecture in conversation with the sun.', body: 'Carved stone, patterned jaali and arches that frame the light — a heritage that has always built around the sky.', alt: 'Stone arches and a lattice-patterned sun' },
  { kind: 'garden', slot: 'garden', number: 'IV', kicker: 'Dappled Light', title: 'A path made for walking slowly.', body: 'Sunlight through leaves, a stone path underfoot, a garden that invites you to stay a little longer.', alt: 'Sunlight falling through leaves onto a stone path' },
]

const IRIS_CLOSED = 'circle(0% at 50% 64%)'
const IRIS_OPEN = 'circle(78% at 50% 64%)'

/**
 * With motion allowed, the four scenes are pinned in place and scrubbed like a film:
 * each chapter opens as an iris over the last while its scene pushes in and the title
 * rises line by line. Without it (or with reduced motion) they remain plain stacked panels.
 */
export function NatureHeritage() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const el = stage.current!
        el.classList.add('is-pinned')
        const panels = gsap.utils.toArray<HTMLElement>('.chap', el)
        const n = panels.length
        const dots = gsap.utils.toArray<HTMLElement>('.chap-dot', el)
        gsap.set('.chap-bar', { scaleY: 0, transformOrigin: 'top' })

        const splits = panels.map((p) => SplitText.create(p.querySelector('.chap-title')!, { type: 'lines', mask: 'lines', linesClass: 'chap-line' }))
        const parts = (i: number) => ({
          kicker: panels[i].querySelector('.chap-kicker'),
          body: panels[i].querySelector('.chap-body'),
          lines: splits[i].lines,
        })
        const reveal = (i: number, at: number | string, tl: gsap.core.Timeline) => {
          const { kicker, body, lines } = parts(i)
          tl.to(kicker, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, at)
            .to(lines, { yPercent: 0, duration: 0.8, stagger: 0.12, ease: 'power4.out' }, typeof at === 'number' ? at + 0.08 : `${at}+=0.08`)
            .to(body, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, typeof at === 'number' ? at + 0.4 : `${at}+=0.4`)
        }
        const hide = (i: number, tl: gsap.core.Timeline, at: number) => {
          const { kicker, body, lines } = parts(i)
          tl.to([kicker, body], { autoAlpha: 0, y: -26, duration: 0.4, ease: 'power2.in' }, at).to(lines, { yPercent: -110, duration: 0.45, stagger: 0.05, ease: 'power2.in' }, at)
        }

        // Starting state: only chapter I is open; everything else waits behind a closed iris.
        panels.forEach((p, i) => {
          const { kicker, body, lines } = parts(i)
          gsap.set(kicker, { autoAlpha: 0, y: 26 })
          gsap.set(body, { autoAlpha: 0, y: 26 })
          gsap.set(lines, { yPercent: 112 })
          gsap.set(p.querySelector('.chap-scene'), { scale: i === 0 ? 1.18 : 1.3 })
          if (i > 0) gsap.set(p, { clipPath: IRIS_CLOSED })
        })

        // Chapter I introduces itself as the stage arrives, before the scrub takes over.
        const intro = gsap.timeline({ paused: true })
        reveal(0, 0, intro)
        ScrollTrigger.create({ trigger: el, start: 'top 65%', once: true, onEnter: () => intro.play() })

        const STEP = 1.7
        const film = gsap.timeline({ defaults: { ease: 'none' } })
        film.to(panels[0].querySelector('.chap-scene'), { scale: 1, duration: 0.9 }, 0)
        for (let i = 1; i < n; i++) {
          const t = 0.4 + (i - 1) * STEP
          hide(i - 1, film, t)
          film.to(panels[i], { clipPath: IRIS_OPEN, duration: 1, ease: 'power2.inOut' }, t + 0.15)
          film.to(panels[i].querySelector('.chap-scene'), { scale: 1, duration: STEP, ease: 'power1.out' }, t + 0.15)
          film.to(panels[i - 1].querySelector('.chap-scene'), { scale: 1.14, duration: 1, ease: 'power1.in' }, t + 0.15)
          film.to(panels[i - 1].querySelector('.chap-shade'), { opacity: 0.55, duration: 1 }, t + 0.15)
          reveal(i, t + 0.75, film)
          film.to('.chap-bar', { scaleY: i / (n - 1), duration: 1, ease: 'power1.inOut' }, t + 0.15)
        }
        film.to({}, { duration: 0.8 }) // hold on the last chapter

        const setActive = (progress: number) => {
          const active = Math.round(progress * (n - 1) + 0.0001)
          dots.forEach((d, i) => (d.dataset.active = String(i === active)))
        }
        setActive(0)
        ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: `+=${n * 90}%`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          animation: film,
          onUpdate: (self) => setActive(self.progress),
        })

        return () => {
          splits.forEach((s) => s.revert())
          el.classList.remove('is-pinned')
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="heritage" ref={root} className="relative bg-forest-950 text-ivory">
      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-28 md:pb-28 md:pt-40">
        <Mandala className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] opacity-[0.12]" />
        <Reveal className="flex items-center gap-4">
          <span className="rule-draw w-10" data-visible="true" aria-hidden="true" />
          <p className="eyebrow text-gold">Nature &amp; Heritage</p>
        </Reveal>
        <h2 className="font-display mt-6 max-w-4xl text-5xl font-medium leading-[0.98] md:text-8xl">
          <MaskedLines lines={['Where the land', <em key="e" className="text-gold-soft">remembers.</em>]} delay={100} />
        </h2>
        <Reveal delay={300}>
          <p className="mt-8 max-w-xl leading-relaxed text-ivory/70">
            Four moments that shape the spirit of Upvan Park — the tree, the water, the stone and the light.
          </p>
        </Reveal>
      </div>

      <div ref={stage} className="heritage-stage relative">
        {chapters.map((c) => (
          <article key={c.kind} className="chap sticky top-0 h-[100svh] w-full overflow-hidden bg-forest-950" aria-label={c.kicker}>
            <div className="chap-scene absolute inset-0 will-change-transform">
              <Media slot={c.slot} alt={c.alt} art={<ChapterScene kind={c.kind} />} />
            </div>
            <div className="chap-shade absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-forest-950/30" />
            <div className="absolute inset-x-0 top-0 h-px bg-gold/40" aria-hidden="true" />

            <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 md:pb-24">
              <p className="chap-kicker eyebrow flex items-center gap-4 text-gold">
                <span className="font-display text-2xl normal-case tracking-normal">{c.number}</span>
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                {c.kicker}
              </p>
              <h3 className="chap-title font-display mt-5 max-w-3xl text-4xl font-medium leading-[1.04] md:text-7xl">{c.title}</h3>
              <p className="chap-body mt-6 max-w-md leading-relaxed text-ivory/80">{c.body}</p>
            </div>
          </article>
        ))}

        <div className="chap-ui pointer-events-none absolute right-5 top-1/2 z-20 -translate-y-1/2 flex-col items-center gap-3 text-ivory md:right-10" aria-hidden="true">
          {chapters.map((c) => (
            <span key={c.kind} className="chap-dot font-display text-lg">{c.number}</span>
          ))}
          <span className="relative mt-2 h-24 w-px bg-ivory/20">
            <span className="chap-bar absolute inset-0 origin-top bg-gold" />
          </span>
        </div>
      </div>
    </section>
  )
}
