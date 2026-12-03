/**
 * A lotus that opens when the hero loads: every petal starts folded almost upright and fans out, outer
 * petals first, then the middle ring, then the front petals, and last the golden seed (CSS, see .petal).
 * Gradients live in <BloomDefs /> (render it once per page).
 */

const PETAL = 'M0 0C-17 -18 -19 -52 0 -82C19 -52 17 -18 0 0Z'

type Tone = 'pink' | 'cream'

const rows: { angles: number[]; k: number; fill: string; stroke: string; pd: number; vein?: boolean }[] = [
  { angles: [-78, -52, -26, 0, 26, 52, 78], k: 0.88, fill: 'back', stroke: '#b83a64', pd: 0 },
  { angles: [-62, -31, 31, 62], k: 0.98, fill: 'mid', stroke: '#c4466f', pd: 0.25 },
  { angles: [-34, 0, 34], k: 0.94, fill: 'front', stroke: '#d65a82', pd: 0.5, vein: true },
]

export function Bloom({ x, y, s = 1, r = 0, tone = 'pink', delay = 0 }: { x: number; y: number; s?: number; r?: number; tone?: Tone; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} style={{ '--bd': `${delay}s` } as React.CSSProperties}>
      {rows.map((row) => (
        <g key={row.fill} fill={`url(#bl-${tone}-${row.fill})`} stroke={row.stroke} strokeWidth="0.6" strokeOpacity="0.55">
          {row.angles.map((a) => (
            <g key={a} transform={`rotate(${a}) scale(${row.k})`}>
              <path className="petal" d={PETAL} style={{ '--a': a, '--pd': `${row.pd}s` } as React.CSSProperties} />
              {row.vein && <path className="petal" d="M0 -6V-62" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" fill="none" style={{ '--a': a, '--pd': `${row.pd}s` } as React.CSSProperties} />}
            </g>
          ))}
        </g>
      ))}
      <g className="bloom-seed">
        <ellipse cx="0" cy="-5" rx="11" ry="4.5" fill="#e8b84a" />
        <ellipse cx="0" cy="-6.5" rx="6" ry="2.4" fill="#fff0b8" />
      </g>
    </g>
  )
}

const stops = (list: [number, string][]) => list.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)

export function BloomDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true" focusable="false">
      <defs>
        {(
          [
            ['pink', 'back', [[0, '#fbd2de'], [0.6, '#ef8bab'], [1, '#d7527f']]],
            ['pink', 'mid', [[0, '#ffe6ee'], [0.55, '#f6a3bd'], [1, '#e0628d']]],
            ['pink', 'front', [[0, '#fffaf6'], [0.55, '#fbc4d5'], [1, '#ee7fa3']]],
            ['cream', 'back', [[0, '#fbeadb'], [0.6, '#f2cdbb'], [1, '#e3a0a6']]],
            ['cream', 'mid', [[0, '#fff4ea'], [0.55, '#f8dccb'], [1, '#eba9b0']]],
            ['cream', 'front', [[0, '#fffdf9'], [0.55, '#fcebdf'], [1, '#f1b9be']]],
          ] as [Tone, string, [number, string][]][]
        ).map(([tone, part, list]) => (
          <linearGradient key={`${tone}-${part}`} id={`bl-${tone}-${part}`} x1="0" y1="1" x2="0" y2="0">
            {stops(list)}
          </linearGradient>
        ))}
      </defs>
    </svg>
  )
}

/**
 * A lily pad that turns slowly on the water. It is drawn as a disc (so the turn reads), squashed to the pad's
 * ellipse, with veins and a notch to show the motion. `dir` is 1 or -1; `dur` is seconds per turn.
 */
export function SpinPad({ x, y, rx, ry, fill, notch, rot = 0, dir = 1, dur = 42 }: { x: number; y: number; rx: number; ry: number; fill: string; notch: string; rot?: number; dir?: 1 | -1; dur?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g transform={`scale(1 ${ry / rx})`}>
        <g className="pad-spin" style={{ animationDuration: `${dur}s`, animationDirection: dir > 0 ? 'normal' : 'reverse' }}>
          <circle r={rx} fill={fill} stroke="#e8c36a" strokeWidth={0.9} strokeOpacity={0.8} />
          <g stroke="#e8c36a" strokeOpacity="0.45" strokeWidth="0.7">
            {Array.from({ length: 14 }, (_, i) => {
              const a = (i / 14) * Math.PI * 2 + 0.2
              return <line key={i} x1="0" y1="0" x2={(Math.cos(a) * rx * 0.95).toFixed(1)} y2={(Math.sin(a) * rx * 0.95).toFixed(1)} />
            })}
          </g>
          <path d={`M0 0L${rx} ${(-rx * 0.13).toFixed(1)}A${rx} ${rx} 0 0 1 ${rx} ${(rx * 0.13).toFixed(1)}Z`} fill={notch} />
        </g>
      </g>
    </g>
  )
}
