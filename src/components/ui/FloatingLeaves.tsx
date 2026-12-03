import type { CSSProperties } from 'react'

/** Seven leaves drifting down through the hero. Pure CSS, so they cost nothing on the main thread. */
const leaves = [
  { x: 8, dur: 19, delay: -4, size: 18, hue: '#6fa56a', drift: 90 },
  { x: 22, dur: 24, delay: -13, size: 13, hue: '#3f7d52', drift: -70 },
  { x: 38, dur: 21, delay: -8, size: 16, hue: '#b89440', drift: 110 },
  { x: 55, dur: 27, delay: -19, size: 11, hue: '#6fa56a', drift: -90 },
  { x: 68, dur: 20, delay: -2, size: 17, hue: '#3f7d52', drift: 80 },
  { x: 82, dur: 25, delay: -15, size: 14, hue: '#c5a15b', drift: -110 },
  { x: 93, dur: 22, delay: -10, size: 12, hue: '#6fa56a', drift: -60 },
]

export function FloatingLeaves() {
  return (
    <div className="leaves pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {leaves.map((l, i) => (
        <svg
          key={i}
          viewBox="0 0 20 32"
          className="leaf absolute top-0"
          style={{ left: `${l.x}%`, width: l.size, height: l.size * 1.6, animationDuration: `${l.dur}s`, animationDelay: `${l.delay}s`, '--drift': `${l.drift}px` } as CSSProperties}
        >
          <path d="M10 1C19 9 19 22 10 31C1 22 1 9 10 1Z" fill={l.hue} opacity="0.85" />
          <path d="M10 4V29" stroke="#0d261b" strokeOpacity="0.35" strokeWidth="0.8" />
        </svg>
      ))}
    </div>
  )
}
