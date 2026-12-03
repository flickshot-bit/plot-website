import { useRef, type CSSProperties } from 'react'
import { ChevronDown } from 'lucide-react'
import { HeroArch, HeroBackdrop } from '../art/HeroArt'
import { GoldParticles } from '../ui/GoldParticles'
import { projects } from '../../data/projects'
import { ButtonLink } from '../ui/Button'
import { useParallax } from '../../hooks/useParallax'

/** Words rise out of their line mask one after another once the intro hands over (CSS, see .hero-word). */
function Line({ text, from = 0, className = '' }: { text: string; from?: number; className?: string }) {
  return (
    <span className="hero-line block overflow-hidden whitespace-nowrap pb-[0.14em] -mb-[0.14em]">
      <span className={className}>
        {text.split(' ').map((w, i) => (
          <span key={i} className="hero-word inline-block" style={{ '--w': from + i } as CSSProperties}>
            {w}
            {'\u00a0'}
          </span>
        ))}
      </span>
    </span>
  )
}

const cities = [...new Set(projects.map((p) => p.city))]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#031a1a] text-ivory">
      <HeroBackdrop />
      <GoldParticles count={34} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-y-14 px-6 pb-40 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-x-6 lg:pb-44">
        <div className="hl order-first lg:order-last lg:col-span-5" style={{ '--kx': '-0.9vw', '--ky': '-0.5vh', '--kd': 0.1 } as CSSProperties}>
          <div className="hero-enter" style={{ '--delay': '450ms' } as CSSProperties}>
            <HeroArch className="max-w-[15.5rem] sm:max-w-[19rem] lg:max-w-[24rem] xl:max-w-[27rem]" />
          </div>
        </div>

        <div className="hero-copy lg:col-span-7">
          <p className="hero-enter eyebrow flex items-center gap-4 text-gold" style={{ '--delay': '100ms' } as CSSProperties}>
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span>Upvan Park</span>
            <span className="font-deva text-base normal-case tracking-normal" lang="hi" aria-hidden="true">उपवन</span>
          </p>

          <h1 className="font-display mt-6 text-[2.5rem] font-medium leading-[0.95] min-[400px]:text-[3rem] sm:text-6xl lg:text-[4.2rem] xl:text-[5.4rem]">
            <Line text="Find Your Peace." />
            <Line text="Find Your Place." from={3} className="italic text-gold-soft" />
          </h1>

          <p className="hero-enter mt-7 max-w-md text-base leading-relaxed text-ivory/85 md:max-w-lg md:text-lg" style={{ '--delay': '900ms' } as CSSProperties}>
            Discover a life inspired by nature, shaped by serenity and designed around the beauty of living.
          </p>

          <div className="hero-enter mt-9 flex flex-col gap-4 sm:flex-row" style={{ '--delay': '1050ms' } as CSSProperties}>
            <ButtonLink href="#projects" variant="gold">Explore Our Projects</ButtonLink>
            <ButtonLink href="#philosophy" variant="ghost" icon={false}>Discover Upvan Park</ButtonLink>
          </div>

          <dl className="hero-enter mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-gold/25 pt-6" style={{ '--delay': '1250ms' } as CSSProperties}>
            <div>
              <dt className="eyebrow text-ivory/60">Rungs</dt>
              <dd className="font-display mt-1 text-3xl text-gold-soft">{projects.length}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ivory/60">Across</dt>
              <dd className="font-display mt-1 text-3xl text-gold-soft">{cities.join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </div>

      <a href="#philosophy" aria-label="Scroll to philosophy" style={{ '--delay': '1600ms' } as CSSProperties} className="hero-enter hero-cue absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 text-ivory/70 hover:text-gold md:flex">
        <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-0 bg-gold" style={{ animation: 'scroll-cue 2.4s var(--ease-premium) infinite' }} />
        </span>
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  )
}
