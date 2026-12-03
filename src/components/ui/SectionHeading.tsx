import type { ReactNode } from 'react'
import { MaskedLines, Reveal } from './Reveal'

interface Props {
  eyebrow: string
  lines: ReactNode[]
  intro?: string
  tone?: 'light' | 'dark'
  className?: string
  size?: 'lg' | 'xl'
}

/** tone = the background it sits on: 'light' => ivory/sand, 'dark' => forest */
export function SectionHeading({ eyebrow, lines, intro, tone = 'light', className = '', size = 'lg' }: Props) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      <Reveal className="flex items-center gap-4">
        <span className="rule-draw w-10 shrink-0" data-visible="true" aria-hidden="true" />
        <p className={`eyebrow ${dark ? 'text-gold' : 'text-earth'}`}>{eyebrow}</p>
      </Reveal>
      <h2 className={`font-display mt-6 font-medium leading-[0.98] ${size === 'xl' ? 'text-6xl md:text-8xl' : 'text-5xl md:text-7xl'} ${dark ? 'text-ivory' : 'text-forest-900'}`}>
        <MaskedLines lines={lines} delay={100} />
      </h2>
      {intro && (
        <Reveal delay={350}>
          <p className={`mt-7 max-w-xl text-base leading-relaxed md:text-lg ${dark ? 'text-ivory/75' : 'text-charcoal/75'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
