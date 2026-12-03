import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Variant = 'gold' | 'ghost' | 'forest' | 'outline'

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-forest-950 hover:bg-gold-soft',
  ghost: 'border border-gold/60 text-ivory hover:bg-gold hover:text-forest-950',
  forest: 'bg-forest-900 text-ivory hover:bg-forest-700',
  outline: 'border border-forest-900/25 text-forest-900 hover:bg-forest-900 hover:text-ivory',
}

const base =
  'btn group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-[background-color,color,transform,box-shadow] duration-500 ease-premium hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60'

interface Common { variant?: Variant; icon?: boolean; children: ReactNode; className?: string }

export function ButtonLink({ variant = 'gold', icon = true, children, className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {icon && <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />}
    </a>
  )
}

export function Button({ variant = 'gold', icon = true, children, className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {icon && <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />}
    </button>
  )
}
