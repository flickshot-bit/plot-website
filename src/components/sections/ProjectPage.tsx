import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Check, MapPin, Route } from 'lucide-react'
import { PlotScene } from '../art/Scenes'
import { Media } from '../ui/Media'
import { ButtonLink } from '../ui/Button'
import { MapViewer } from '../ui/MapViewer'
import { creditFor } from '../../data/credits'
import { company } from '../../data/site'
import type { PlanSet, Project } from '../../data/projects'
import { closeProjectPage } from '../../lib/projectRoute'
import { selectProject } from '../../lib/projectSelection'

/** Placeholder for maps that are still being prepared. */
function ComingSoon({ soon, project }: { soon: NonNullable<Project['details']>['comingSoon'] & object; project: Project }) {
  return (
    <section className="mt-20 md:mt-28" aria-labelledby="soon-heading">
      <p className="eyebrow text-earth">{soon.kicker}</p>
      <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-forest-900 px-6 py-16 text-center text-ivory shadow-2xl shadow-forest-950/20 md:px-16 md:py-24">
        <div className="jaali pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
        <svg viewBox="0 0 400 220" className="pointer-events-none absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#e8ddc9" strokeOpacity="0.25" strokeWidth="1">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M-10 ${40 + i * 40}C100 ${10 + i * 40} 180 ${70 + i * 36} 260 ${44 + i * 40}S360 ${30 + i * 38} 420 ${56 + i * 38}`} />
            ))}
          </g>
        </svg>
        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
          <span className="relative grid h-20 w-20 place-items-center" aria-hidden="true">
            <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
              <circle className="pulse-ring" cx="40" cy="40" r="14" fill="none" stroke="#c5a15b" strokeWidth="1.2" />
              <circle className="pulse-ring" cx="40" cy="40" r="14" fill="none" stroke="#c5a15b" strokeWidth="1.2" style={{ animationDelay: '-1.4s' }} />
            </svg>
            <MapPin className="relative h-8 w-8 text-gold" strokeWidth={1.4} />
          </span>
          <h2 id="soon-heading" className="font-display mt-8 text-5xl font-medium leading-tight md:text-7xl">
            {soon.title} {soon.titleAccent && <em className="text-gold-soft">{soon.titleAccent}</em>}
          </h2>
          <span className="mt-8 block h-px w-16 bg-gold" aria-hidden="true" />
          <p className="mt-8 leading-relaxed text-ivory/80 md:text-lg">{soon.text}</p>
          <ButtonLink href="#contact" className="mt-10" onClick={() => { selectProject(project.id); closeProjectPage(); location.hash = '#contact' }}>
            Enquire about {project.rung}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

/** One or more plot plans. With several, they become tabs so the visitor can switch without scrolling. */
function PlansSection({ plans, project }: { plans: PlanSet; project: Project }) {
  const [active, setActive] = useState(0)
  const l = plans.items[active]
  const tabbed = plans.items.length > 1
  const hasNumbers = l.sizes?.some((r) => r.plots)
  return (
    <section className="mt-20 md:mt-28" aria-labelledby="plans-heading">
      <p className="eyebrow text-earth">{plans.kicker}</p>
      <h2 id="plans-heading" className="font-display mt-4 text-4xl font-medium leading-tight text-forest-900 md:text-6xl">
        {plans.title} {plans.titleAccent && <em className="text-forest-700">{plans.titleAccent}</em>}
      </h2>
      <p className="mt-5 max-w-2xl leading-relaxed text-charcoal/75">{plans.intro}</p>

      {tabbed && (
        <div role="tablist" aria-label="Plot plans" className="mt-8 inline-flex rounded-full border border-forest-900/20 bg-white/50 p-1">
          {plans.items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              role="tab"
              id={`plan-tab-${i}`}
              aria-selected={i === active}
              aria-controls="plan-panel"
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${i === active ? 'bg-forest-900 text-ivory' : 'text-forest-900/70 hover:text-forest-900'}`}
            >
              {it.tab}
            </button>
          ))}
        </div>
      )}

      <div id="plan-panel" role={tabbed ? 'tabpanel' : undefined} aria-labelledby={tabbed ? `plan-tab-${active}` : undefined}>
        <MapViewer
          key={l.src}
          src={l.src}
          alt={l.alt}
          width={l.width}
          height={l.height}
          title={project.name}
          place={l.tab}
          caption={l.caption}
          kicker="Plot layout"
          noun="plan"
          compass={l.compass}
          focus={l.focus}
          hotspots={l.hotspots}
          surface="bg-white"
          heightClass={l.width / l.height > 3 ? 'h-[17rem] sm:h-[22rem] lg:h-[26rem]' : 'h-[28rem] sm:h-[34rem] lg:h-[42rem]'}
        />
        {l.notice && <p className="mt-4 max-w-3xl text-sm text-charcoal/65">{l.notice}</p>}

        {l.sizes && (
          <>
            <h3 className="font-display mt-14 text-3xl font-medium text-forest-900 md:text-4xl">Plots by size</h3>
            <div className="mt-6 overflow-x-auto rounded-[1.5rem] border border-forest-900/15">
              <table className="w-full min-w-[34rem] border-collapse text-left">
                <caption className="sr-only">Plot numbers grouped by area in square feet</caption>
                <thead className="bg-forest-900 text-ivory">
                  <tr className="text-[0.68rem] uppercase tracking-[0.18em]">
                    <th scope="col" className="px-5 py-4 font-semibold">Area</th>
                    {hasNumbers && <th scope="col" className="px-5 py-4 font-semibold">Plot numbers</th>}
                    <th scope="col" className="px-5 py-4 text-right font-semibold">Plots</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-900/10 bg-white/60 text-charcoal/85">
                  {l.sizes.map((r) => (
                    <tr key={r.area}>
                      <th scope="row" className="px-5 py-4 align-top font-display text-xl font-medium text-forest-900">
                        {r.area}
                        {r.note && <span className="mt-0.5 block font-sans text-xs font-normal text-charcoal/60">{r.note}</span>}
                      </th>
                      {hasNumbers && <td className="px-5 py-4 align-top">{r.plots}</td>}
                      <td className="px-5 py-4 text-right align-top font-semibold text-forest-900">{r.count}</td>
                    </tr>
                  ))}
                </tbody>
                {l.plotCount && (
                  <tfoot className="bg-sand text-forest-900">
                    <tr>
                      <th scope="row" colSpan={hasNumbers ? 2 : 1} className="px-5 py-4 font-semibold">Total plots</th>
                      <td className="px-5 py-4 text-right font-semibold">{l.plotCount}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </>
        )}
        {l.survey && (
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            {l.survey.map((x) => (
              <div key={x.label} className="flex gap-2">
                <dt className="text-charcoal/60">{x.label}:</dt>
                <dd className="font-semibold text-forest-900">{x.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

/** Full-screen project page. It sits over the main site, which stays mounted so its scroll position survives. */
export function ProjectPage({ project: p }: { project: Project }) {
  const root = useRef<HTMLDivElement>(null)
  const d = p.details!
  const credit = creditFor(p.id)

  useEffect(() => {
    const el = root.current!
    el.scrollTop = 0
    el.focus({ preventScroll: true })
    document.body.classList.add('is-locked')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeProjectPage()
    window.addEventListener('keydown', onKey)
    const prevTitle = document.title
    document.title = `${p.name} | ${company.brand}`
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
      document.title = prevTitle
    }
  }, [p])

  return (
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={p.name} className="fixed inset-0 z-[60] overflow-y-auto bg-ivory outline-none">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-forest-950/90 px-4 py-3 text-ivory backdrop-blur-md md:px-8">
        <a href="#projects" className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ivory/85 transition-colors hover:text-gold" onClick={(e) => { e.preventDefault(); closeProjectPage() }}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
        </a>
        <ButtonLink href="#contact" className="!px-5 !py-2.5" onClick={() => { selectProject(p.id); closeProjectPage(); location.hash = '#contact' }}>
          Enquire Now
        </ButtonLink>
      </header>

      <section className="relative isolate overflow-hidden bg-forest-950 text-ivory">
        <div className="absolute inset-0">
          <Media slot="rung-1" alt={`${p.name}, ${p.location}`} art={<PlotScene tone={p.tone} />} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-forest-950/30" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[26rem] max-w-6xl flex-col justify-end px-6 pb-12 pt-24 md:min-h-[34rem] md:pb-16">
          <p className="eyebrow text-gold">Upvan Park · {p.category}</p>
          <h1 className="font-display mt-4 text-6xl font-medium leading-none md:text-9xl">{p.rung}</h1>
          <p className="font-display mt-4 text-2xl italic text-gold-soft md:text-3xl">{p.line}</p>
          <p className="mt-6 flex items-center gap-2 text-ivory/85">
            <MapPin className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
            {d.address}
          </p>
          {credit && (
            <p className="mt-6 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/55">{credit.subject}, {credit.area} · Regional landmark, not the project site</p>
          )}
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <section className="lg:col-span-7" aria-labelledby="about-heading">
            <p className="eyebrow text-earth">About {p.rung}</p>
            <h2 id="about-heading" className="font-display mt-4 text-4xl font-medium leading-tight text-forest-900 md:text-6xl">
              A plot of your own, <em className="text-forest-700">close to everything.</em>
            </h2>
            {d.hindiLine && <p className="font-deva mt-4 text-lg font-medium text-earth">{d.hindiLine}</p>}
            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/80 md:text-lg">
              {d.description.map((t) => <p key={t}>{t}</p>)}
            </div>
            {d.facts && (
              <dl className="mt-10 grid gap-x-10 border-t border-forest-900/10 sm:grid-cols-2" aria-label={`${p.rung} at a glance`}>
                {d.facts.map((f) => (
                  <div key={f.label} className="border-b border-forest-900/10 py-4">
                    <dt className="eyebrow text-earth">{f.label}</dt>
                    <dd className="mt-1.5 text-charcoal/85">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          <aside className="lg:col-span-5" aria-label="At a glance">
            <div className="rounded-[2rem] bg-forest-900 p-8 text-ivory shadow-2xl shadow-forest-950/20">
              <p className="eyebrow text-gold">At a glance</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
                {p.priceLabel && <span className="eyebrow text-ivory/60">{p.priceLabel}</span>}
                <span className="font-display text-5xl font-medium text-gold-soft">{p.price}</span>
                {p.priceNote && <span className="eyebrow text-ivory/60">{p.priceNote}</span>}
              </p>
              <ul className="mt-6 space-y-2.5" aria-label="Highlights">
                {d.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3"><Check className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />{h}</li>
                ))}
              </ul>
              {d.note && <p className="mt-6 border-t border-ivory/15 pt-5 text-sm text-ivory/65">{d.note}</p>}
              <ButtonLink href="#contact" className="mt-7" onClick={() => { selectProject(p.id); closeProjectPage(); location.hash = '#contact' }}>
                Enquire about {p.rung}
              </ButtonLink>
            </div>
          </aside>
        </div>

        {d.map && (
        <section className="mt-20 md:mt-28" aria-labelledby="map-heading">
          <p className="eyebrow text-earth">Location</p>
          <h2 id="map-heading" className="font-display mt-4 text-4xl font-medium leading-tight text-forest-900 md:text-6xl">Find {p.rung} on the map</h2>
          <MapViewer src={d.map.src} alt={d.map.alt} width={d.map.width} height={d.map.height} pin={d.map.pin} title={p.name} place={d.address} caption={d.map.caption} />
        </section>
        )}

        {d.plans && <PlansSection plans={d.plans} project={p} />}
        {d.comingSoon && <ComingSoon soon={d.comingSoon} project={p} />}

        {(d.connectivity || d.amenities) && (
        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-16">
          {d.connectivity && (
          <section aria-labelledby="connect-heading">
            <h2 id="connect-heading" className="font-display text-3xl font-medium text-forest-900 md:text-4xl">{d.connectivityTitle ?? 'Highway connectivity'}</h2>
            <ul className="mt-6 divide-y divide-forest-900/10">
              {d.connectivity.map((c) => (
                <li key={c.place} className="flex items-baseline gap-3 py-3.5">
                  <Route className="h-4 w-4 shrink-0 translate-y-0.5 text-gold" strokeWidth={1.8} aria-hidden="true" />
                  <span className="flex-1 text-charcoal/80">{c.place}</span>
                  <span className="font-display text-2xl text-forest-900">{c.time}</span>
                </li>
              ))}
            </ul>
          </section>
          )}
          {d.amenities && (
          <section aria-labelledby="amen-heading">
            <h2 id="amen-heading" className="font-display text-3xl font-medium text-forest-900 md:text-4xl">Basic amenities</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 divide-forest-900/10 text-charcoal/80">
              {d.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2.5 border-b border-forest-900/10 py-3.5"><Check className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />{a}</li>
              ))}
            </ul>
          </section>
          )}
        </div>
        )}

        {d.features && (
        <section className="mt-16 md:mt-24" aria-labelledby="feat-heading">
          <h2 id="feat-heading" className="font-display text-3xl font-medium text-forest-900 md:text-4xl">Key features</h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {d.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 border-b border-forest-900/10 py-3.5 text-charcoal/80"><Check className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />{f}</li>
            ))}
          </ul>
        </section>
        )}

        <div className="mt-20 flex flex-wrap items-center gap-4 border-t border-forest-900/10 pt-10">
          <ButtonLink href={company.phoneHref} variant="forest" icon={false}>Call {company.phone}</ButtonLink>
          <a href="#projects" className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-forest-900 nav-link" onClick={(e) => { e.preventDefault(); closeProjectPage() }}>Back to all projects</a>
        </div>
      </main>
    </div>
  )
}
