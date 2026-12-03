interface LogoProps {
  className?: string
  withWordmark?: boolean
  tone?: 'light' | 'dark'
}

/** A rising lotus over still water — the sun sits in its centre petal. */
export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 6c5.5 5.5 7.5 12.5 0 24-7.5-11.5-5.5-18.5 0-24Z" />
        <path d="M24 30C15 27 9.5 20.5 9.5 14.5c7.5.8 13 6.5 14.5 15.5Z" />
        <path d="M24 30c9-3 14.5-9.5 14.5-15.5-7.5.8-13 6.5-14.5 15.5Z" />
      </g>
      <circle cx="24" cy="19" r="2.2" fill="#c5a15b" />
      <path d="M7 38c5.500-3 11-3 17 0s11.500 3 17 0M13 43c3.500-1.800 7-1.800 11 0s7.500 1.800 11 0" stroke="#c5a15b" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ className = '', withWordmark = true, tone = 'light' }: LogoProps) {
  const color = tone === 'light' ? 'text-ivory' : 'text-forest-900'
  return (
    <span className={`inline-flex items-center gap-3 ${color} ${className}`}>
      <LogoMark />
      {withWordmark && (
        <span className="leading-none">
          <span className="font-display block text-[1.65rem] font-medium tracking-[0.2em]">UPVAN PARK</span>
          <span className="mt-1.5 block text-[0.55rem] font-semibold uppercase tracking-[0.42em] text-gold">Arunodaya Homes</span>
        </span>
      )}
    </span>
  )
}
