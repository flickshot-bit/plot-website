import { useRef } from 'react'
import { useTilt } from '../../hooks/useTilt'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { PlotScene } from '../art/Scenes'
import { Media } from '../ui/Media'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { projects, type FrameShape, type Project } from '../../data/projects'
import { creditFor } from '../../data/credits'
import { selectProject } from '../../lib/projectSelection'
import { projectHref } from '../../lib/projectRoute'
import { gsap, useGSAP, DESKTOP_MOTION } from '../../lib/gsap'

/** Each Rung gets its own silhouette so the set feels curated, not templated. */
const frames: Record<FrameShape, { box: string; radius: string; hover: string; ar: number }> = {
  arch: { ar: 0.8, box: 'aspect-[4/5]', radius: '999px 999px 0 0', hover: '999px 999px 2rem 2rem' },
  leaf: { ar: 1.25, box: 'aspect-[5/4]', radius: '0 12rem 0 12rem', hover: '12rem 0 12rem 0' },
  oval: { ar: 1, box: 'aspect-square', radius: '50%', hover: '46% 54% 50% 50% / 56% 56% 44% 44%' },
  tall: { ar: 0.74, box: 'aspect-[4/5.4]', radius: '2rem 2rem 14rem 14rem', hover: '14rem 14rem 2rem 2rem' },
  wide: { ar: 1.78, box: 'aspect-[16/9]', radius: '0', hover: '0' },
}

function Price({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3">
      {p.priceLabel && <span className={`eyebrow ${dark ? 'text-ivory/60' : 'text-earth'}`}>{p.priceLabel}</span>}
      <span className={`font-display text-5xl font-medium md:text-6xl ${dark ? 'text-gold-soft' : 'text-forest-700'}`}>{p.price}</span>
      {p.priceNote && <span className={`eyebrow ${dark ? 'text-ivory/60' : 'text-earth'}`}>{p.priceNote}</span>}
    </p>
  )
}

function Highlights({ d, dark = false }: { d: NonNullable<Project['details']>; dark?: boolean }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Highlights">
      {d.highlights.map((h) => (
        <li key={h} className={`rounded-full border border-gold/60 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] ${dark ? 'text-ivory' : 'text-forest-900'}`}>{h}</li>
      ))}
    </ul>
  )
}

/** Opens the full project page (description, map, connectivity) for projects that have one. */
function DetailsLink({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <a href={projectHref(p.id)} className={`group/link mt-9 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-gold' : 'text-forest-900'}`}>
      <span className="nav-link">View details &amp; map</span>
      <span className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-500 ${dark ? 'border-gold/50 group-hover/link:bg-gold group-hover/link:text-forest-950' : 'border-forest-900/30 group-hover/link:bg-forest-900 group-hover/link:text-gold'}`}>
        <ArrowUpRight className="btn-arrow h-4 w-4 group-hover/link:translate-x-0.5" aria-hidden="true" />
      </span>
    </a>
  )
}

function EnquireLink({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <a
      href="#contact"
      onClick={() => selectProject(p.id)}
      className={`group/link mt-9 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-gold' : 'text-forest-900'}`}
    >
      <span className="nav-link">Enquire about {p.rung}</span>
      <span className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-500 ${dark ? 'border-gold/50 group-hover/link:bg-gold group-hover/link:text-forest-950' : 'border-forest-900/30 group-hover/link:bg-forest-900 group-hover/link:text-gold'}`}>
        <ArrowUpRight className="btn-arrow h-4 w-4 group-hover/link:translate-x-0.5" aria-hidden="true" />
      </span>
    </a>
  )
}

/** Context caption: the photo shows a regional landmark, never the project site itself. */
function PhotoCaption({ id, dark = false, className = '' }: { id: string; dark?: boolean; className?: string }) {
  const c = creditFor(id)
  if (!c) return null
  return (
    <p className={`text-[0.65rem] uppercase tracking-[0.2em] ${dark ? 'text-ivory/60' : 'text-charcoal/55'} ${className}`}>
      {c.subject}, {c.area} <span className="mx-1.5 text-gold" aria-hidden="true">·</span> Regional landmark, not the project site
    </p>
  )
}

function ProjectRow({ p, flip }: { p: Project; flip: boolean }) {
  const f = frames[p.shape]
  const tilt = useRef<HTMLDivElement>(null)
  useTilt(tilt)
  return (
    <article className="proj grid items-center gap-10 md:gap-16 lg:grid-cols-12" aria-label={p.name}>
      <Reveal variant="clip" className={`relative lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div className={`proj-wrap relative mx-auto w-full ${p.shape === 'tall' ? 'max-w-md' : p.shape === 'oval' ? 'max-w-xl' : 'max-w-2xl'}`} style={{ '--ar': f.ar } as React.CSSProperties}>
          {/* Three planes under one perspective: gold ring behind, picture, price chip in front. */}
          <div ref={tilt} className="proj-tilt">
            <div className="proj-ring pointer-events-none absolute inset-0 border border-gold/60" style={{ borderRadius: f.radius }} aria-hidden="true" />
            <div className={`proj-frame relative overflow-hidden bg-forest-900 ${f.box} [border-radius:var(--r)] hover:[border-radius:var(--rh)]`} style={{ '--r': f.radius, '--rh': f.hover } as React.CSSProperties}>
              <div className="proj-par absolute inset-0 will-change-transform">
                <div className="proj-art absolute inset-0">
                  <Media slot={p.id as 'rung-1'} alt={`${p.name}, ${p.location}`} art={<PlotScene tone={p.tone} />} />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-forest-950/10" aria-hidden="true" />
              <div className="absolute inset-0 bg-gold/15 mix-blend-soft-light" aria-hidden="true" />
            </div>
            <div className="proj-chip rounded-full bg-forest-950/85 px-4 py-2 text-ivory shadow-xl shadow-black/30" aria-hidden="true">
              <span className="eyebrow block text-gold" style={{ fontSize: '0.6rem' }}>{p.city}</span>
              <span className="font-display text-lg leading-tight">{p.priceLabel ? `${p.priceLabel} ` : ''}{p.price}</span>
            </div>
          </div>
          <PhotoCaption id={p.id} className="mt-6 text-center" />
        </div>
      </Reveal>

      <div className={`relative lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <span className="proj-num font-display pointer-events-none absolute -top-16 right-0 select-none text-[9rem] leading-none md:-top-24 md:text-[13rem]" aria-hidden="true">{p.number}</span>
        <Reveal className="relative">
          <p className="eyebrow text-earth">Upvan Park</p>
          <h3 className="font-display mt-3 text-6xl font-medium leading-none text-forest-900 md:text-8xl">
            {p.details ? <a href={projectHref(p.id)} className="transition-colors hover:text-forest-700">{p.rung}</a> : p.rung}
          </h3>
          <p className="font-display mt-4 text-2xl italic text-forest-700">{p.line}</p>
          <span className="relative mt-8 block h-px w-full bg-forest-900/10" aria-hidden="true">
            <span className="proj-rule absolute left-0 top-0 h-px w-16 bg-gold" />
          </span>
          <p className="eyebrow mt-8 text-charcoal/70">{p.category}</p>
          <div className="mt-4"><Price p={p} /></div>
          <p className="mt-6 flex items-center gap-2 text-charcoal/80">
            <MapPin className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
            {p.details?.address ?? p.location}
          </p>
          {p.details && <Highlights d={p.details} />}
          {p.details ? (
            <div className="flex flex-wrap items-center gap-x-10">
              <DetailsLink p={p} />
              <EnquireLink p={p} />
            </div>
          ) : (
            <EnquireLink p={p} />
          )}
        </Reveal>
      </div>
    </article>
  )
}

function FeaturedProject({ p }: { p: Project }) {
  return (
    <article className="proj relative isolate overflow-hidden bg-forest-950 text-ivory" aria-label={p.name}>
      <div className="proj-par absolute inset-0 will-change-transform">
        <div className="proj-art absolute inset-0">
          <Media slot="rung-5" alt={`${p.name}, ${p.location}`} art={<PlotScene tone={p.tone} />} />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/55 to-forest-950/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-gold/15 mix-blend-soft-light" aria-hidden="true" />
      <div className="jaali pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[44rem] max-w-7xl flex-col justify-end px-6 py-20 md:min-h-[52rem] md:py-28">
        <span className="proj-num font-display pointer-events-none absolute right-6 top-10 select-none text-[9rem] leading-none md:text-[15rem]" aria-hidden="true">{p.number}</span>
        <Reveal>
          <p className="eyebrow flex items-center gap-4 text-gold">
            <span className="h-px w-10 bg-gold" aria-hidden="true" /> The Premium Rung
          </p>
          <h3 className="font-display mt-6 text-6xl font-medium leading-none md:text-9xl">
            {p.details ? <a href={projectHref(p.id)} className="transition-colors hover:text-gold-soft">{p.rung}</a> : p.rung}
          </h3>
          <p className="font-display mt-4 text-3xl italic text-gold-soft">{p.line}</p>
          <span className="relative mt-8 block h-px w-full max-w-md bg-ivory/20" aria-hidden="true">
            <span className="proj-rule absolute left-0 top-0 h-px w-16 bg-gold" />
          </span>
          <p className="eyebrow mt-8 text-ivory/70">{p.category}</p>
          <div className="mt-4"><Price p={p} dark /></div>
          <p className="mt-6 flex items-center gap-2 text-ivory/85">
            <MapPin className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
            {p.details?.address ?? p.location}
          </p>
          {p.details && <Highlights d={p.details} dark />}
          {p.details ? (
            <div className="flex flex-wrap items-center gap-x-10">
              <DetailsLink p={p} dark />
              <EnquireLink p={p} dark />
            </div>
          ) : (
            <EnquireLink p={p} dark />
          )}
        </Reveal>
        <PhotoCaption id={p.id} dark className="mt-10 max-w-md" />
      </div>
    </article>
  )
}

export function Projects() {
  const rungs = projects.slice(0, 4)
  const premium = projects[4]
  const hs = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Desktop: the five Rungs become one pinned horizontal gallery. Elsewhere they stay stacked.
      mm.add(DESKTOP_MOTION, () => {
        const wrap = hs.current!
        const track = wrap.querySelector<HTMLElement>('.hscroll-track')!
        const count = wrap.querySelector<HTMLElement>('.hs-count')!
        const bar = wrap.querySelector<HTMLElement>('.hs-bar')!
        const panels = gsap.utils.toArray<HTMLElement>('.hscroll-panel', wrap)
        wrap.classList.add('is-horizontal')

        const dist = () => track.scrollWidth - window.innerWidth
        gsap.set(bar, { scaleX: 0, transformOrigin: 'left' })
        const slide = gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(bar, { scaleX: self.progress })
              count.textContent = String(Math.min(panels.length, Math.round(self.progress * (panels.length - 1)) + 1)).padStart(2, '0')
            },
          },
        })

        // Inside each panel the picture drifts against the pan, giving the track depth.
        panels.forEach((panel) => {
          const par = panel.querySelector('.proj-par')
          if (!par) return
          gsap.fromTo(par, { xPercent: -7, scale: 1.18 }, { xPercent: 7, scale: 1.18, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } })
          const num = panel.querySelector('.proj-num')
          if (num) gsap.fromTo(num, { xPercent: 30 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } })
        })

        return () => {
          wrap.classList.remove('is-horizontal')
        }
      })
      return () => mm.revert()
    },
    { scope: hs },
  )

  return (
    <section id="projects" className="relative bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 md:pt-44">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-8" eyebrow="Explore Our Projects" size="xl" lines={['Five Rungs.', <em key="e" className="text-forest-700">One way of living.</em>]} />
          <Reveal delay={300} className="lg:col-span-4">
            <p className="max-w-sm leading-relaxed text-charcoal/75">
              Each Rung of Upvan Park is its own landscape in its own place — united by the same belief that a home belongs close to nature.
            </p>
          </Reveal>
        </div>
      </div>

      <div ref={hs} className="hscroll">
        <div className="hscroll-track">
          {rungs.map((p, i) => (
            <div key={p.id} className="hscroll-panel">
              <div className="mx-auto w-full max-w-7xl px-6 py-14 md:py-20">
                <ProjectRow p={p} flip={i % 2 === 1} />
              </div>
            </div>
          ))}
          <div className="hscroll-panel is-feature">
            <FeaturedProject p={premium} />
          </div>
        </div>
        <div className="hscroll-ui pointer-events-none absolute inset-x-0 bottom-7 z-20 items-center justify-center gap-5 text-gold" aria-hidden="true">
          <span className="font-display text-xl text-gold"><span className="hs-count">01</span> <span className="opacity-50">/ 0{projects.length}</span></span>
          <span className="block h-px w-48 bg-gold/30"><span className="hs-bar block h-full w-full bg-gold" /></span>
          <span className="eyebrow text-gold/80">Scroll</span>
        </div>
      </div>
    </section>
  )
}
