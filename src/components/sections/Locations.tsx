import { useRef, useState } from 'react'
import { PlotScene } from '../art/Scenes'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { locations } from '../../data/projects'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'

const [dariyapur, chaksurat, sarai, vrindavan] = locations
const route = (a: { x: number; y: number }, b: { x: number; y: number }, bend: number) =>
  `M${a.x} ${a.y}Q${(a.x + b.x) / 2 + bend} ${(a.y + b.y) / 2 - Math.abs(bend) * 0.6} ${b.x} ${b.y}`

const routes = [
  { d: route(vrindavan, dariyapur, 10) },
  { d: route(dariyapur, sarai, -40) },
  { d: route(dariyapur, chaksurat, 30) },
]

export function Locations() {
  const [active, setActive] = useState(0)
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // The journey draws itself as the map crosses the screen: markers appear, routes trace between them.
        gsap.set('.map-marker', { transformBox: 'fill-box', transformOrigin: '50% 50%' })
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.map-fig', start: 'top 70%', end: 'bottom 40%', scrub: 1 } })
        tl.fromTo('.map-marker', { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: 0.18, duration: 0.4, ease: 'back.out(2)' }, 0)
          .fromTo('.route', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.55, duration: 1.1, ease: 'none' }, 0.2)
          .fromTo('.route-flow', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, '>')
        gsap.fromTo('.map-art', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.map-fig', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="locations" ref={root} className="relative overflow-hidden bg-sand py-28 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-8" eyebrow="A Connection with the Land" size="xl" lines={['Four places.', <em key="e" className="text-forest-700">One belonging.</em>]} />
          <Reveal delay={300} className="lg:col-span-4">
            <p className="max-w-sm leading-relaxed text-charcoal/75">
              From the banks of the Ganga in Bihar to the sacred land of Vrindavan, each Rung is rooted in a place with its own story.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal variant="scale" className="lg:col-span-7">
            <figure className="map-fig relative overflow-hidden rounded-[2rem] bg-forest-900 shadow-2xl shadow-forest-950/20">
              <div className="jaali absolute inset-0 opacity-[0.07]" aria-hidden="true" />
              <div className="no-scrollbar relative overflow-x-auto" tabIndex={0} aria-label="Scrollable map">
              <svg viewBox="0 0 1000 640" className="map-art relative block w-full min-w-[720px]" role="img" aria-label="Illustrative map showing Dariyapur and Chaksurat in Patna, Sarai in Hajipur and Vrindavan in Mathura">
                <defs>
                  <radialGradient id="map-glow" cx="0.72" cy="0.5" r="0.6">
                    <stop offset="0" stopColor="#c5a15b" stopOpacity="0.2" />
                    <stop offset="1" stopColor="#c5a15b" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="map-river" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#8fc0b3" stopOpacity="0" />
                    <stop offset="0.4" stopColor="#8fc0b3" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#8fc0b3" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <rect width="1000" height="640" fill="url(#map-glow)" />

                {/* contour lines */}
                <g fill="none" stroke="#e8ddc9" strokeOpacity="0.1" strokeWidth="1">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <path key={i} d={`M-20 ${90 + i * 100}C200 ${40 + i * 100} 380 ${150 + i * 90} 560 ${100 + i * 100}S860 ${60 + i * 96} 1020 ${120 + i * 96}`} />
                  ))}
                </g>

                {/* rivers */}
                <path d="M0 190C180 262 380 366 560 352S790 326 1000 352" fill="none" stroke="url(#map-river)" strokeWidth="9" strokeLinecap="round" />
                <path d="M92 110C170 210 110 296 200 366S250 520 224 640" fill="none" stroke="url(#map-river)" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
                <text x="840" y="338" fill="#8fc0b3" fillOpacity="0.8" fontSize="15" letterSpacing="6" className="font-display" fontStyle="italic">GANGA</text>
                <text x="218" y="560" fill="#8fc0b3" fillOpacity="0.7" fontSize="14" letterSpacing="6" className="font-display" fontStyle="italic">YAMUNA</text>

                {/* routes: draw in, then keep a slow dashed flow */}
                {routes.map((r, i) => (
                  <g key={i}>
                    <path d={r.d} pathLength={1} className="route" fill="none" stroke="#c5a15b" strokeWidth="1.6" strokeLinecap="round" />
                    <path d={r.d} className="route-flow" fill="none" stroke="#f4e3b0" strokeOpacity="0.5" strokeWidth="1" />
                  </g>
                ))}

                {/* markers */}
                {locations.map((l, i) => {
                  const on = i === active
                  return (
                    <g key={l.place} className="map-marker" onMouseEnter={() => setActive(i)} style={{ cursor: 'pointer' }}>
                      <circle className="pulse-ring" cx={l.x} cy={l.y} r="14" fill="none" stroke="#c5a15b" strokeWidth="1.2" style={{ animationDelay: `${i * -0.7}s` }} />
                      <circle cx={l.x} cy={l.y} r={on ? 11 : 8} fill={on ? '#c5a15b' : '#173d2d'} stroke="#c5a15b" strokeWidth="2" style={{ transition: 'r 0.5s, fill 0.5s' }} />
                      <circle cx={l.x} cy={l.y} r="3" fill={on ? '#0d261b' : '#c5a15b'} />
                      <text x={l.x + (l.labelSide === 'right' ? 26 : -26)} y={l.y - 2 + (l.labelDy ?? 0)} textAnchor={l.labelSide === 'right' ? 'start' : 'end'} fill="#f5f0e5" fontSize="30" className="font-display" fontWeight="500">
                        {l.place}
                      </text>
                      <text x={l.x + (l.labelSide === 'right' ? 26 : -26)} y={l.y + 20 + (l.labelDy ?? 0)} textAnchor={l.labelSide === 'right' ? 'start' : 'end'} fill="#c5a15b" fontSize="11" letterSpacing="3.5">
                        {l.region.toUpperCase()}
                      </text>
                    </g>
                  )
                })}
              </svg>
              </div>
              <figcaption className="absolute bottom-4 left-5 text-[0.65rem] uppercase tracking-[0.25em] text-ivory/45">Illustrative map · not to scale</figcaption>
            </figure>
          </Reveal>

          <ul className="flex flex-col justify-center lg:col-span-5" aria-label="Project locations">
            {locations.map((l, i) => {
              const on = i === active
              return (
                <Reveal as="li" key={l.place} delay={i * 100}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-6 border-b border-forest-900/15 py-6 text-left"
                  >
                    <span className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-full transition-[transform,box-shadow] duration-700 ease-premium ${on ? 'scale-105 shadow-xl shadow-forest-950/25 ring-2 ring-gold ring-offset-4 ring-offset-sand' : ''}`}>
                      <PlotScene tone={l.tone} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`font-display block text-4xl leading-none transition-colors duration-500 ${on ? 'text-forest-900' : 'text-forest-900/60'}`}>{l.place}</span>
                      <span className="eyebrow mt-2 block text-earth">{l.region}</span>
                    </span>
                    <span className="flex gap-1.5" aria-label={`Rung ${l.rungs.join(' and ')}`}>
                      {l.rungs.map((r) => (
                        <span key={r} className={`grid h-9 min-w-9 place-items-center rounded-full border px-2 text-xs font-semibold transition-colors duration-500 ${on ? 'border-gold bg-gold text-forest-950' : 'border-forest-900/25 text-forest-900/70'}`}>
                          {r}
                        </span>
                      ))}
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
