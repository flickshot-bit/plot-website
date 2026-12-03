import { seeded } from './pieces'

/**
 * A peacock "eye" feather drawn procedurally: ~300 individual barbs fanned off a curved
 * rachis, coloured by position (blue/teal near the eye, emerald through the vane, bronze
 * and gold at the fringe), with a layered iridescent eyespot on top. The barbs are
 * grouped into colour buckets so the whole feather is ~30 SVG nodes. It is defined once
 * as a <symbol>; every <Feather /> is a cheap <use> of it.
 *
 * Replaceable in Phase 3 by a real 3D model or a photographed asset.
 */

const W = 200
const BASE = 590 // quill base (y)
const LEN = 550
const EYE_T = 0.76

const rachisX = (t: number) => 100 + 7 * Math.sin(t * Math.PI * 0.9)
const rachisY = (t: number) => BASE - LEN * t
/** Half-width of the vane at t (0 = quill, 1 = rounded tip). */
const half = (t: number) => {
  if (t < 0.08) return 0
  const u = Math.pow(Math.min(1, (t - 0.08) / 0.92), 1.3)
  return 66 * Math.pow(Math.sin(Math.PI * u), 0.7)
}

const palette = ['#0a3f8f', '#0c5fa0', '#0d7f9a', '#0f9a86', '#12a070', '#1a9a55', '#3a9a40', '#6a9a32', '#98923a', '#b89440', '#c79a45', '#a8742a']
const BUCKETS = 18

function mix(a: string, b: string, k: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16))
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16))
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(',')})`
}
const bucketColor = (b: number) => {
  const f = (b / (BUCKETS - 1)) * (palette.length - 1)
  const i = Math.min(palette.length - 2, Math.floor(f))
  return mix(palette[i], palette[i + 1], f - i)
}

function build() {
  const rnd = seeded(7)
  const buckets: string[] = Array.from({ length: BUCKETS }, () => '')
  const wisps: string[] = []
  const COUNT = 165
  for (let n = 0; n < COUNT; n++) {
    const t = 0.1 + (n / (COUNT - 1)) * 0.9
    const w = half(t)
    for (const side of [-1, 1]) {
      const wisp = t < 0.5
      const reach = wisp ? 0.55 + rnd() * 0.75 : 0.82 + rnd() * 0.18
      const wx = w * reach
      const x0 = rachisX(t)
      const y0 = rachisY(t)
      const rise = 22 + w * 0.62 * reach
      const x1 = x0 + side * wx
      const y1 = y0 - rise + (wisp ? rnd() * 18 : 0)
      const qx = x0 + side * wx * 0.55
      const qy = y0 - rise * 0.12
      const d = `M${x0.toFixed(1)} ${y0.toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
      if (wisp && rnd() < 0.5) {
        wisps.push(d)
        continue
      }
      const u2 = w > 0 ? Math.min(1, wx / w) : 0
      const s = 0.55 * Math.pow(u2, 1.2) + 0.45 * Math.pow(Math.max(0, (0.9 - t) / 0.9), 1.2)
      const b = Math.max(0, Math.min(BUCKETS - 1, Math.round(s * (BUCKETS - 1) * 1.05 + (rnd() - 0.5) * 2.2)))
      buckets[b] += d
    }
  }
  // Silhouette of the vane, used as an under-fill and as the lighting overlay.
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = 0.08 + (i / 40) * 0.92
    const h = half(t) * 0.98
    left.push(`${(rachisX(t) - h).toFixed(1)} ${(rachisY(t) - h * 0.2).toFixed(1)}`)
    right.push(`${(rachisX(t) + h).toFixed(1)} ${(rachisY(t) - h * 0.2).toFixed(1)}`)
  }
  const outline = `M${left.join('L')}L${right.reverse().join('L')}Z`
  return { buckets, wisps: wisps.join(''), outline }
}

const feather = build()

const ey = rachisY(EYE_T)
const ex = rachisX(EYE_T)

export const FEATHER_ID = 'uv-feather'

/** Render once, anywhere in the tree. Holds the gradients and the shared symbol. */
export function FeatherSprite() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="uvf-under" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#3a2a10" />
          <stop offset="0.45" stopColor="#0b3d2c" />
          <stop offset="1" stopColor="#06304a" />
        </linearGradient>
        <linearGradient id="uvf-light" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0" stopColor="#000" stopOpacity="0.5" />
          <stop offset="0.42" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.7" stopColor="#fff2c4" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff2c4" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="uvf-rachis" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7a5a24" />
          <stop offset="0.5" stopColor="#d9c28a" />
          <stop offset="1" stopColor="#8fb08a" />
        </linearGradient>
        <radialGradient id="uvf-ring" cx="0.4" cy="0.35" r="0.85">
          <stop offset="0" stopColor="#e2c06a" />
          <stop offset="0.55" stopColor="#a67a26" />
          <stop offset="1" stopColor="#4e3510" />
        </radialGradient>
        <radialGradient id="uvf-green" cx="0.4" cy="0.35" r="0.85">
          <stop offset="0" stopColor="#3fcf9b" />
          <stop offset="0.6" stopColor="#0e7a5c" />
          <stop offset="1" stopColor="#063b34" />
        </radialGradient>
        <radialGradient id="uvf-blue" cx="0.4" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#5fe0d8" />
          <stop offset="0.45" stopColor="#1a74c4" />
          <stop offset="1" stopColor="#0a1f6a" />
        </radialGradient>
        <radialGradient id="uvf-core" cx="0.38" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#3a2a8a" />
          <stop offset="0.6" stopColor="#140a3c" />
          <stop offset="1" stopColor="#05030f" />
        </radialGradient>
        <symbol id={FEATHER_ID} viewBox={`0 0 ${W} 600`}>
          <path d={feather.outline} fill="url(#uvf-under)" opacity="0.62" />
          <path d={feather.wisps} stroke="#b89440" strokeOpacity="0.4" strokeWidth="0.7" fill="none" strokeLinecap="round" />
          {feather.buckets.map((d, i) => (
            <path key={i} d={d} stroke={bucketColor(i)} strokeWidth="1" strokeOpacity="0.92" fill="none" strokeLinecap="round" />
          ))}
          <path d={`M${rachisX(0)} ${BASE}` + Array.from({ length: 22 }, (_, i) => `L${rachisX((i + 1) / 22).toFixed(1)} ${rachisY((i + 1) / 22).toFixed(1)}`).join('')} stroke="url(#uvf-rachis)" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* Eyespot: bronze ring, emerald ring, royal-blue/turquoise iris, deep indigo heart */}
          <g transform={`translate(${ex} ${ey})`}>
            <ellipse rx="34" ry="45" fill="url(#uvf-ring)" />
            <ellipse rx="28" ry="38" fill="url(#uvf-green)" />
            <ellipse rx="21" ry="30" fill="url(#uvf-blue)" />
            <path d="M0 -18C10 -14 13 -2 9 6C6 12 3 17 0 20C-3 17 -6 12 -9 6C-13 -2 -10 -14 0 -18Z" fill="url(#uvf-core)" />
            <ellipse cx="-7" cy="-14" rx="5" ry="9" fill="#fff" opacity="0.28" transform="rotate(-18 -7 -14)" />
          </g>
          <path d={feather.outline} fill="url(#uvf-light)" />
        </symbol>
      </defs>
    </svg>
  )
}

export function Feather({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} 600`} className={className} aria-hidden="true" focusable="false">
      <use href={`#${FEATHER_ID}`} />
    </svg>
  )
}
