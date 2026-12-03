/**
 * Hand-built SVG motifs shared by every scene. Each returns a <g> in local
 * coordinates (ground line at y = 0) so scenes can place and scale them.
 */

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const seeded = rng

// ---- Banyan: wide layered canopy, forked limbs, buttress trunk, aerial roots ----
const r = rng(11)
const RX = 275
const RY = 64
const canopy = [
  // large masses along the crown for a readable silhouette
  ...Array.from({ length: 11 }, (_, i) => {
    const t = (i / 10) * 2 - 1
    return { x: t * 235, y: -250 - Math.cos(t * 1.4) * 38 + (r() - 0.5) * 22, r: 36 + r() * 22 }
  }),
  // smaller foliage clusters for a broken, leafy edge
  ...Array.from({ length: 84 }, () => {
    const a = r() * Math.PI * 2
    const d = Math.sqrt(r())
    return { x: Math.cos(a) * d * RX, y: -246 + Math.sin(a) * d * RY, r: 13 + r() * 25 }
  }),
]
const limbs = [
  'M0 -190C-30 -230 -100 -236 -170 -246',
  'M0 -190C30 -230 100 -236 170 -246',
  'M-4 -200C-80 -214 -180 -214 -250 -226',
  'M4 -200C80 -214 180 -214 250 -226',
  'M0 -210C-6 -240 -4 -262 0 -285',
]
const hangers = Array.from({ length: 34 }, (_, i) => {
  const x = -250 + i * 14.8 + r() * 8
  const y0 = -246 + RY * Math.sqrt(Math.max(0, 1 - (x / RX) ** 2)) * 0.75
  const pillar = i % 8 === 4
  return { x, y0, len: pillar ? -y0 : 30 + r() * 95, w: pillar ? 6 + r() * 3 : 1.1 + r() * 1.5, bend: (r() - 0.5) * 12 }
})

export function Banyan({ x = 0, y = 0, s = 1, fill }: { x?: number; y?: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={fill}>
      <path stroke="none" d="M-78 0C-40 -6 -34 -44 -30 -110C-28 -150 -22 -180 -12 -208L24 -208C32 -180 36 -146 38 -108C42 -44 50 -6 88 0Z" />
      {limbs.map((d) => (
        <path key={d} d={d} fill="none" strokeWidth="13" strokeLinecap="round" />
      ))}
      {canopy.map((c, i) => (
        <circle key={i} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} stroke="none" />
      ))}
      {hangers.map((h, i) => (
        <path key={i} fill="none" strokeWidth={h.w} strokeLinecap="round" d={`M${h.x.toFixed(1)} ${h.y0.toFixed(1)}q${h.bend.toFixed(1)} ${(h.len / 2).toFixed(1)} 0 ${h.len.toFixed(1)}`} />
      ))}
    </g>
  )
}

// ---- Round tree (background) ----
export function Tree({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <rect x="-3" y="-4" width="6" height="40" />
      <ellipse cx="0" cy="-26" rx="30" ry="40" />
      <ellipse cx="-16" cy="-8" rx="20" ry="24" />
      <ellipse cx="17" cy="-10" rx="20" ry="26" />
    </g>
  )
}

// ---- Lotus, in bloom, with a lily pad ----
export function Lotus({ x, y, s = 1, petal = '#f7e6d6', tip = '#e29aa0', pad = '#1d4a37' }: { x: number; y: number; s?: number; petal?: string; tip?: string; pad?: string }) {
  const outer = [-62, -32, 32, 62]
  const d = 'M0 0C-15 -10 -16 -36 0 -54C16 -36 15 -10 0 0Z'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-30" cy="8" rx="46" ry="9" fill={pad} opacity="0.95" />
      <ellipse cx="38" cy="12" rx="38" ry="7" fill={pad} opacity="0.85" />
      {outer.map((a) => (
        <path key={a} d={d} transform={`rotate(${a})`} fill={petal} stroke={tip} strokeWidth="1" strokeOpacity="0.5" />
      ))}
      <path d={d} transform="rotate(-14) scale(.92)" fill={petal} stroke={tip} strokeWidth="1" strokeOpacity="0.5" />
      <path d={d} transform="rotate(14) scale(.92)" fill={petal} stroke={tip} strokeWidth="1" strokeOpacity="0.5" />
      <path d={d} fill="#fff6ea" stroke={tip} strokeWidth="1" strokeOpacity="0.6" />
      <circle cx="0" cy="-8" r="5" fill="#d9b252" />
    </g>
  )
}

// ---- Temple-inspired shikhara silhouette ----
export function Temple({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <path d="M-70 0V-26H-58V-44H-44V-62H-32V-80H-22C-18 -120 -8 -150 0 -178C8 -150 18 -120 22 -80H32V-62H44V-44H58V-26H70V0Z" />
      <path d="M-4 -176H4V-206H-4Z" />
      <circle cx="0" cy="-212" r="6" />
      <path d="M-22 -80H22V-70H-22Z M-32 -62H32V-54H-32Z" opacity="0.5" />
    </g>
  )
}

// ---- Pointed arch row for the heritage scene ----
export function Arch({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  const shoulder = h * 0.55
  return (
    <path
      fill={fill}
      d={`M${x} ${y}V${y - shoulder}Q${x} ${y - h * 0.86} ${x + w / 2} ${y - h}Q${x + w} ${y - h * 0.86} ${x + w} ${y - shoulder}V${y}Z`}
    />
  )
}

// ---- Birds crossing the horizon ----
export function Birds({ stroke, y = 0, items = 5 }: { stroke: string; y?: number; items?: number }) {
  const rb = rng(5)
  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {Array.from({ length: items }, (_, i) => {
        const s = 0.7 + rb() * 0.8
        return (
          <g key={i} transform={`translate(0 ${y + i * 26 + rb() * 40})`}>
            <path
              className="bird"
              style={{ animationDelay: `${-i * 9.5}s`, animationDuration: `${40 + i * 5}s` }}
              d={`M0 0q${6 * s} ${-7 * s} ${12 * s} 0q${6 * s} ${-7 * s} ${12 * s} 0`}
            />
          </g>
        )
      })}
    </g>
  )
}

// ---- Soft radiating sunbeams ----
export function Rays({ cx, cy, id, color = '#fbe7b0', count = 9, spread = 1400 }: { cx: number; cy: number; id: string; color?: string; count?: number; spread?: number }) {
  return (
    <g style={{ transformOrigin: `${cx}px ${cy}px`, mixBlendMode: 'screen' }} className="svg-spin" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-ray`} gradientUnits="userSpaceOnUse" x1={cx} y1={cy} x2={cx + spread} y2={cy}>
          <stop offset="0" stopColor={color} stopOpacity="0.16" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={`M${cx} ${cy}L${cx + spread} ${cy - 30}L${cx + spread} ${cy + 30}Z`} fill={`url(#${id}-ray)`} transform={`rotate(${(i * 360) / count} ${cx} ${cy})`} />
      ))}
    </g>
  )
}

// ---- Sun with soft halo ----
export function Sun({ id, cx, cy, r, halo = 4.5, color = '#fff0c8', glow = '#f6d58f' }: { id: string; cx: number; cy: number; r: number; halo?: number; color?: string; glow?: string }) {
  return (
    <g aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={glow} stopOpacity="0.9" />
          <stop offset="0.35" stopColor={glow} stopOpacity="0.35" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r * halo} fill={`url(#${id}-halo)`} />
      <circle cx={cx} cy={cy} r={r} fill={color} />
    </g>
  )
}

export function Sky({ id, stops, w = 1600, h = 900 }: { id: string; stops: [number, string][]; w?: number; h?: number }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {stops.map(([o, c]) => (
            <stop key={o} offset={o} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
    </>
  )
}

export function Mist({ y, w = 1600, opacity = 0.14, className = 'drift' }: { y: number; w?: number; opacity?: number; className?: string }) {
  return (
    <g className={className} opacity={opacity} fill="#f6e7c0" aria-hidden="true">
      <ellipse cx={w * 0.2} cy={y} rx={w * 0.2} ry="22" />
      <ellipse cx={w * 0.55} cy={y - 40} rx={w * 0.26} ry="26" />
      <ellipse cx={w * 0.88} cy={y + 14} rx={w * 0.2} ry="20" />
    </g>
  )
}

// ---- Mandala: concentric petal rings, stroke-only, for watermarks ----
/** `duration` is the seconds per turn; `counter` makes the inner rings turn the other way. */
export function Mandala({ className = '', stroke = '#c5a15b', spin = true, duration = 240, counter = false }: { className?: string; stroke?: string; spin?: boolean; duration?: number; counter?: boolean }) {
  const ring = (n: number, inner: number, outer: number, w: number) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${n}-${i}`}
        transform={`rotate(${(i * 360) / n})`}
        d={`M0 ${-inner}C${w} ${-inner - (outer - inner) * 0.3} ${w} ${-inner - (outer - inner) * 0.7} 0 ${-outer}C${-w} ${-inner - (outer - inner) * 0.7} ${-w} ${-inner - (outer - inner) * 0.3} 0 ${-inner}Z`}
      />
    ))
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke={stroke} strokeWidth="0.35" aria-hidden="true">
      <g className={spin ? 'svg-spin' : undefined} style={spin ? { animationDuration: `${duration}s` } : undefined}>
        <circle r="98" />
        <circle r="94" strokeDasharray="1 2.4" />
        {ring(24, 70, 92, 5)}
        {ring(16, 48, 72, 7)}
        <circle r="70" />
      </g>
      <g className={spin ? (counter ? 'svg-spin svg-spin-rev' : 'svg-spin') : undefined} style={spin ? { animationDuration: `${counter ? duration * 0.8 : duration}s` } : undefined}>
        {ring(12, 26, 50, 8)}
        {ring(8, 8, 28, 6)}
        <circle r="48" />
        <circle r="26" />
        <circle r="6" />
      </g>
    </svg>
  )
}

/** A fan of broad leaves rooted at (x, y) — foreground planting for the hero. */
export function Frond({ x, y, s = 1, flip = false, seed = 1, fill, vein, className = 'sway' }: { x: number; y: number; s?: number; flip?: boolean; seed?: number; fill: string; vein: string; className?: string }) {
  const rnd = rng(seed)
  const leaves = Array.from({ length: 11 }, (_, i) => {
    const a = -72 + i * 14.4 + (rnd() - 0.5) * 9
    const len = 150 + rnd() * 110 - Math.abs(i - 5) * 6
    const w = 15 + rnd() * 9
    return { a, len, w }
  })
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className={className}>
        {leaves.map((l, i) => (
          <g key={i} transform={`rotate(${l.a})`}>
            <path d={`M0 0C${l.w} ${-l.len * 0.3} ${l.w * 1.1} ${-l.len * 0.72} 0 ${-l.len}C${-l.w * 1.1} ${-l.len * 0.72} ${-l.w} ${-l.len * 0.3} 0 0Z`} fill={fill} />
            <path d={`M0 -4L0 ${-l.len * 0.9}`} stroke={vein} strokeWidth="1.4" opacity="0.5" />
          </g>
        ))}
      </g>
    </g>
  )
}
