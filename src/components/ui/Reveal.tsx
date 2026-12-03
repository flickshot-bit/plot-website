import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  variant?: 'up' | 'scale' | 'clip'
  /** Delay in ms, used for staggering siblings */
  delay?: number
  className?: string
}

const variantClass = { up: 'reveal', scale: 'reveal-scale', clip: 'reveal-clip' } as const

export function Reveal({ children, as: Tag = 'div', variant = 'up', delay = 0, className = '' }: RevealProps) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} className={`${variantClass[variant]} ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** Heading whose lines slide up out of a mask. Pass each line as a string. */
export function MaskedLines({ lines, className = '', delay = 0, step = 110 }: { lines: ReactNode[]; className?: string; delay?: number; step?: number }) {
  const ref = useReveal<HTMLSpanElement>()
  return (
    <span ref={ref} className={`block ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask" style={{ '--delay': `${delay + i * step}ms` } as CSSProperties}>
          <span>{line}</span>
        </span>
      ))}
    </span>
  )
}
