import type { CSSProperties } from 'react'
import { Feather } from './Feather'
import { HeroPainting } from './HeroPainting'
import { Bloom, BloomDefs, SpinPad } from './Bloom'
import { Mandala } from './pieces'

/**
 * The home hero's artwork: a peacock-teal sky with a slow gold mandala, drifting peacock feathers and a lotus pond
 * along the bottom. Everything is SVG/CSS, and each layer takes its parallax from the --mx/--my/--sy variables
 * that useParallax writes on the hero (see .hl in index.css).
 */

const par = (kx: number, ky: number, kd: number) => ({ '--kx': `${kx}vw`, '--ky': `${ky}vh`, '--kd': kd }) as CSSProperties

const bloom: { x: number; y: number; s: number; tone: 'pink' | 'cream' }[] = [
  { x: 120, y: 262, s: 1.25, tone: 'cream' },
  { x: 330, y: 276, s: 0.85, tone: 'pink' },
  { x: 560, y: 268, s: 1.05, tone: 'cream' },
  { x: 820, y: 280, s: 0.8, tone: 'pink' },
  { x: 1040, y: 266, s: 1.2, tone: 'cream' },
  { x: 1290, y: 278, s: 0.9, tone: 'pink' },
  { x: 1500, y: 262, s: 1.15, tone: 'cream' },
]

export function HeroBackdrop() {
  return (
    <>
      <BloomDefs />
      <div className="hero-peacock absolute inset-0" aria-hidden="true" />
      <div className="jaali pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />

      <div className="hl pointer-events-none absolute inset-0" style={par(-0.5, -0.3, 0.05)} aria-hidden="true">
        <Mandala className="absolute right-[-12%] top-1/2 w-[92vw] max-w-[980px] -translate-y-1/2 opacity-[0.3] md:right-[-4%] md:w-[62vw]" stroke="#e2c06a" duration={70} counter />
      </div>

      {/* Peacock feathers drifting at different depths. */}
      <div className="hl pointer-events-none absolute inset-0" style={par(-1.6, -1, 0.16)} aria-hidden="true">
        <div className="hero-feather absolute right-[2%] top-[9%] h-44 w-[3.6rem] opacity-70 md:h-72 md:w-24" style={{ '--r': '24deg' } as CSSProperties}>
          <Feather className="h-full w-full" />
        </div>
        <div className="hero-feather absolute bottom-[30%] right-[40%] hidden h-52 w-[4.2rem] opacity-55 md:block" style={{ '--r': '-30deg', animationDelay: '-4s' } as CSSProperties}>
          <Feather className="h-full w-full" />
        </div>
        <div className="hero-feather absolute right-[17%] top-[3%] hidden h-36 w-12 opacity-45 lg:block" style={{ '--r': '12deg', animationDelay: '-7s' } as CSSProperties}>
          <Feather className="h-full w-full" />
        </div>
      </div>

      {/* Lotus pond: water, pads and blooms swaying gently. */}
      <div className="hl pointer-events-none absolute inset-x-0 bottom-0" style={par(-0.35, 0, 0.04)} aria-hidden="true">
        <svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" className="block h-[24vh] min-h-[10rem] w-full">
          <defs>
            <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0b4a4c" stopOpacity="0" />
              <stop offset="0.55" stopColor="#07302f" stopOpacity="0.9" />
              <stop offset="1" stopColor="#031a1a" />
            </linearGradient>
          </defs>
          <rect y="120" width="1600" height="180" fill="url(#hero-water)" />
          <g fill="none" stroke="#e8ddc9" strokeOpacity="0.14">
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M-20 ${200 + i * 26}C260 ${186 + i * 26} 520 ${214 + i * 26} 820 ${200 + i * 26}S1360 ${188 + i * 26} 1640 ${204 + i * 26}`} />
            ))}
          </g>
          {bloom.map((b, i) => (
            <g key={b.x} className="hero-lotus" style={{ animationDelay: `${-i * 1.3}s` }}>
              <SpinPad x={b.x - 30 * b.s} y={b.y + 8 * b.s} rx={46 * b.s} ry={9 * b.s} fill="#0f5a4a" notch="#06302f" dir={i % 2 ? -1 : 1} dur={38 + (i % 3) * 6} />
              <SpinPad x={b.x + 38 * b.s} y={b.y + 12 * b.s} rx={38 * b.s} ry={7 * b.s} fill="#0f5a4a" notch="#06302f" rot={4} dir={i % 2 ? 1 : -1} dur={46 + (i % 3) * 5} />
              <Bloom x={b.x} y={b.y} s={b.s} tone={b.tone} delay={1.6 + i * 0.25} />
            </g>
          ))}
        </svg>
      </div>
    </>
  )
}

/** A gold jharokha arch holding the painting, with a lotus resting on its sill. */
export function HeroArch({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      <div className="arch-glow pointer-events-none absolute -inset-8 md:-inset-14" aria-hidden="true" />
      <div className="relative aspect-[4/5.2]">
        <div className="absolute inset-0 border border-gold/70" style={{ borderRadius: '999px 999px 1.4rem 1.4rem' }} aria-hidden="true" />
        <div className="absolute inset-[9px] border border-gold/35" style={{ borderRadius: '999px 999px 1rem 1rem' }} aria-hidden="true" />
        <div className="absolute inset-[18px] overflow-hidden bg-forest-950 shadow-2xl shadow-black/50" style={{ borderRadius: '999px 999px 0.7rem 0.7rem' }}>
          <HeroPainting className="arch-img absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#031a1a]/55 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 bg-gold/10 mix-blend-soft-light" aria-hidden="true" />
        </div>
        <svg viewBox="-110 -90 220 130" className="pointer-events-none absolute -bottom-9 left-1/2 w-44 -translate-x-1/2 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] md:w-56" aria-hidden="true">
          <g className="hero-lotus">
            <SpinPad x={-45} y={22} rx={69} ry={13.5} fill="#0f5a4a" notch="#06302f" dur={36} />
            <SpinPad x={57} y={28} rx={57} ry={10.5} fill="#0f5a4a" notch="#06302f" rot={4} dir={-1} dur={44} />
            <Bloom x={0} y={10} s={1.5} tone="cream" delay={1.1} />
          </g>
        </svg>
      </div>
    </div>
  )
}
