import { useId, type CSSProperties } from 'react'
import type { SceneTone } from '../../data/projects'
import { Arch, Banyan, Birds, Frond, Lotus, Mist, Rays, seeded, Sky, Sun, Temple, Tree } from './pieces'
import { GoldParticles } from '../ui/GoldParticles'
import { FloatingLeaves } from '../ui/FloatingLeaves'

const uid = (raw: string) => raw.replace(/:/g, '')
const full = 'absolute inset-0 h-full w-full'

/* ------------------------------------------------------------------ */
/* Hero: sunrise landscape with banyan, distant temple, stone path     */
/* ------------------------------------------------------------------ */
/** Depth of the camera rig, in px. A layer pushed back by `z` is scaled up by (P - z) / P so it still fills the frame. */
const P = 1200
function layerVars(z: number, kx: number, ky: number, kd: number): CSSProperties {
  return { '--z': `${z}px`, '--s': (((P - z) / P) * 1.07).toFixed(4), '--kx': `${kx}vw`, '--ky': `${ky}vh`, '--kd': kd } as CSSProperties
}

export function HeroScene() {
  const id = uid(useId())
  const layer = `hl ${full}`
  const vb = { viewBox: '0 0 1600 900', preserveAspectRatio: 'xMidYMax slice' as const }
  return (
    <div className="hero-bg absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-persp absolute inset-0">
        <div className="hero-cam absolute inset-0">
          <svg className={layer} style={layerVars(-420, 0.3, 0.2, 0.5)} {...vb}>
            <Sky id={`${id}k`} stops={[[0, '#0d261b'], [0.22, '#1d4a37'], [0.42, '#5f7a4e'], [0.58, '#c9ab68'], [0.74, '#f2d99e'], [1, '#f2d99e']]} />
            <Sun id={`${id}s`} cx={900} cy={560} r={62} halo={6} />
            <Rays cx={900} cy={560} id={`${id}r`} count={14} />
          </svg>
          <svg className={`${layer} drift-slow`} style={layerVars(-320, 0.5, 0.3, 0.42)} {...vb}>
            <Mist y={330} opacity={0.12} className="" />
            <Mist y={520} opacity={0.16} className="" />
          </svg>
          <svg className={layer} style={layerVars(-230, 0.8, 0.4, 0.3)} {...vb}>
            <path d="M0 650C200 570 380 620 600 570S1000 540 1240 595 1500 590 1600 560V900H0Z" fill="#3a6a50" opacity="0.8" />
            <Temple x={1250} y={598} s={0.5} fill="#27533e" />
            <Birds stroke="#1a3a2b" y={250} items={5} />
          </svg>
          <svg className={layer} style={layerVars(-110, 1.3, 0.6, 0.18)} {...vb}>
            <path d="M0 720C240 650 460 710 720 665S1120 640 1360 695 1520 695 1600 675V900H0Z" fill="#1f4d38" />
            <Tree x={1340} y={690} s={0.8} fill="#17402d" />
            <Tree x={1450} y={705} s={0.6} fill="#17402d" />
            <Tree x={720} y={700} s={0.3} fill="#1b4a35" />
            <Tree x={1000} y={700} s={0.28} fill="#1b4a35" />
            <g fill="rgba(232,221,201,0.14)" transform="translate(-110 0)">
              <path d="M1010 690C1030 722 940 752 930 790C920 830 840 860 800 900L1060 900C1050 860 1110 830 1118 790C1126 752 1050 722 1030 690Z" />
            </g>
            <g stroke="#e8ddc9" strokeOpacity="0.2" strokeWidth="1.2" fill="none" transform="translate(-110 0)">
              <path d="M970 730H1090M940 780H1110M890 840H1150" />
            </g>
            {/* Garden lamps along the path */}
            {[[845, 742], [985, 742], [802, 810], [1030, 812]].map(([x, y]) => (
              <g key={x}>
                <circle cx={x} cy={y} r="26" fill="#f6d58f" opacity="0.16" />
                <circle cx={x} cy={y} r="9" fill="#f6d58f" opacity="0.4" />
                <circle cx={x} cy={y} r="2.6" fill="#fff0c8" />
              </g>
            ))}
          </svg>
          <svg className={layer} style={layerVars(0, 2, 1, 0.08)} {...vb}>
            <path d="M0 810C300 760 520 820 820 792S1300 760 1600 800V900H0Z" fill="#0f2f20" />
            <g className="sway">
              <Banyan x={560} y={830} s={1.18} fill="#07170f" />
            </g>
            <Tree x={110} y={800} s={1.4} fill="#07170f" />
            <Tree x={1520} y={810} s={1.3} fill="#07170f" />
          </svg>
          {/* Foreground planting: closest to the camera, slightly out of focus */}
          <svg className={`${layer} hero-fore`} style={layerVars(170, 3.4, 1.8, 0)} {...vb}>
            <Frond x={90} y={940} s={1.5} seed={3} fill="#071a10" vein="#1d4a37" />
            <Frond x={300} y={960} s={1.05} seed={9} fill="#0a2417" vein="#285b43" />
            <Frond x={1520} y={950} s={1.6} flip seed={5} fill="#071a10" vein="#1d4a37" />
            <Frond x={1290} y={975} s={1.0} flip seed={12} fill="#0a2417" vein="#285b43" />
          </svg>
        </div>
      </div>
      <FloatingLeaves />
      <GoldParticles count={46} />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent via-40% to-forest-950/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/55 via-transparent to-transparent" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Project / editorial scenes (800x600), one per tone                  */
/* ------------------------------------------------------------------ */
export function PlotScene({ tone, className = '' }: { tone: SceneTone; className?: string }) {
  const id = uid(useId())
  const common = { viewBox: '0 0 800 600', preserveAspectRatio: 'xMidYMid slice' as const, className: `${full} ${className}`, 'aria-hidden': true }

  switch (tone) {
    case 'meadow': // lotus pond
      return (
        <svg {...common}>
          <Sky id={`${id}k`} stops={[[0, '#a9c8b4'], [0.5, '#f1e2bd'], [1, '#f6ddb0']]} w={800} h={600} />
          <Sun id={`${id}s`} cx={560} cy={250} r={36} halo={4.5} />
          <path d="M0 300C140 260 260 290 400 262S640 262 800 296V600H0Z" fill="#6f9f7e" opacity="0.85" />
          <Tree x={80} y={290} s={0.9} fill="#2f6247" />
          <Tree x={690} y={288} s={1.1} fill="#2f6247" />
          <defs>
            <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d7c58e" />
              <stop offset="1" stopColor="#285b43" />
            </linearGradient>
          </defs>
          <rect y="320" width="800" height="280" fill={`url(#${id}w)`} />
          <g fill="none" stroke="#fff3cf" strokeOpacity="0.5">
            {[0, 1, 2].map((i) => (
              <ellipse key={i} className="ripple" style={{ animationDelay: `${i * -1.6}s` }} cx={360 + i * 70} cy={470 + i * 20} rx="80" ry="12" />
            ))}
          </g>
          <Lotus x={250} y={440} s={1.15} />
          <Lotus x={520} y={500} s={1.5} />
          <Lotus x={400} y={380} s={0.7} />
        </svg>
      )
    case 'canopy': // banyan
      return (
        <svg {...common}>
          <Sky id={`${id}k`} stops={[[0, '#4f7f68'], [0.6, '#bfd29c'], [1, '#e9e0a8']]} w={800} h={600} />
          <Sun id={`${id}s`} cx={400} cy={250} r={44} halo={5} color="#fbf3c8" />
          <Rays cx={400} cy={250} id={`${id}r`} count={8} spread={700} />
          <path d="M0 470C200 440 340 480 500 456S720 450 800 470V600H0Z" fill="#2c6246" />
          <Banyan x={400} y={500} s={1.02} fill="#0d2a1c" />
          <path d="M0 520C200 500 340 540 500 520S720 510 800 530V600H0Z" fill="#0a2016" />
        </svg>
      )
    case 'river': // river bend
      return (
        <svg {...common}>
          <Sky id={`${id}k`} stops={[[0, '#7aa6b0'], [0.55, '#f0d9b5'], [1, '#f6e1b8']]} w={800} h={600} />
          <Sun id={`${id}s`} cx={300} cy={280} r={34} halo={5} />
          <path d="M0 330C160 300 280 330 420 308S660 296 800 330V600H0Z" fill="#6a9a86" opacity="0.8" />
          <defs>
            <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e8d4a2" />
              <stop offset="0.6" stopColor="#7fb0a4" />
              <stop offset="1" stopColor="#3a7a68" />
            </linearGradient>
          </defs>
          <path d="M300 335C380 360 470 340 560 390S780 470 800 520V600H190C260 540 150 470 230 420S270 345 300 335Z" fill={`url(#${id}w)`} />
          <path d="M0 440C120 420 180 460 230 480S160 560 80 600H0Z" fill="#2d6a4c" />
          <Tree x={70} y={440} s={1.1} fill="#1b4c3b" />
          <Tree x={150} y={470} s={0.8} fill="#1b4c3b" />
          <path d="M800 470C700 470 650 520 620 600H800Z" fill="#1b4c3b" />
          <Birds stroke="#27543f" y={140} items={4} />
        </svg>
      )
    case 'dusk': // temple silhouette at dusk
      return (
        <svg {...common}>
          <Sky id={`${id}k`} stops={[[0, '#233a35'], [0.5, '#b9855a'], [1, '#f0bd7c']]} w={800} h={600} />
          <Sun id={`${id}s`} cx={400} cy={330} r={58} halo={4.5} color="#ffe2ae" glow="#ffc77c" />
          <path d="M0 400C140 360 260 390 400 372S640 366 800 396V600H0Z" fill="#43664f" />
          <Temple x={400} y={430} s={1.35} fill="#0f261b" />
          <Tree x={120} y={440} s={1.2} fill="#0a1f16" />
          <Tree x={680} y={436} s={1.3} fill="#0a1f16" />
          <path d="M0 470C160 450 300 490 460 472S700 456 800 480V600H0Z" fill="#17382a" />
          <g stroke="#e3cf9f" strokeOpacity="0.4" fill="none" strokeWidth="1.2">
            <path d="M130 600L330 480M280 600L370 480M420 600L420 480M560 600L470 480M700 600L510 480" />
          </g>
        </svg>
      )
    default: // dawn — plotted land with a stone path
      return (
        <svg {...common}>
          <Sky id={`${id}k`} stops={[[0, '#9ec4b0'], [0.6, '#f4dcb0'], [1, '#f8e4b8']]} w={800} h={600} />
          <Sun id={`${id}s`} cx={560} cy={290} r={40} halo={5} color="#fff4d6" />
          <path d="M0 340C120 290 220 310 340 280S560 280 800 330V600H0Z" fill="#6fa184" opacity="0.8" />
          <path d="M0 420C140 360 260 400 400 370S640 360 800 410V600H0Z" fill="#3f7a59" />
          <g stroke="#f4e3b0" strokeOpacity="0.5" strokeWidth="1.2" fill="none">
            <path d="M120 600L330 410M260 600L370 410M400 600L410 410M540 600L450 410M680 600L490 410" />
            <path d="M262 470H560M214 510H610M150 560H690" />
          </g>
          <path d="M400 600C380 540 470 520 440 470S420 420 430 400L446 400C446 420 484 450 490 480S440 540 470 600Z" fill="#f3e6c4" opacity="0.5" />
          <path d="M0 490C160 450 300 520 460 490S700 460 800 500V600H0Z" fill="#1f4f38" opacity="0.92" />
          <Tree x={70} y={470} s={1.2} fill="#0f2f20" />
          <Tree x={140} y={486} s={0.8} fill="#0f2f20" />
          <Tree x={700} y={462} s={1.3} fill="#0f2f20" />
          <Birds stroke="#2a5a43" y={150} items={3} />
        </svg>
      )
  }
}

/* ------------------------------------------------------------------ */
/* Full-width chapter scenes (1600x900)                                */
/* ------------------------------------------------------------------ */
export type ChapterKind = 'banyan' | 'lotus' | 'heritage' | 'garden' | 'belong'

export function ChapterScene({ kind }: { kind: ChapterKind }) {
  const id = uid(useId())
  const svg = { viewBox: '0 0 1600 900', preserveAspectRatio: 'xMidYMid slice' as const, className: full, 'aria-hidden': true }

  if (kind === 'banyan')
    return (
      <svg {...svg}>
        <Sky id={`${id}k`} stops={[[0, '#12352a'], [0.5, '#6c7d4e'], [1, '#d6b36d']]} />
        <Sun id={`${id}s`} cx={800} cy={360} r={80} halo={5} />
        <Rays cx={800} cy={360} id={`${id}r`} count={12} />
        <Mist y={560} opacity={0.18} />
        <path d="M0 700C260 660 520 700 800 680S1340 650 1600 690V900H0Z" fill="#244f39" />
        <Banyan x={800} y={860} s={2.35} fill="#06150d" />
        <path d="M0 830C300 800 560 840 840 822S1340 800 1600 830V900H0Z" fill="#040e09" />
      </svg>
    )

  if (kind === 'lotus')
    return (
      <svg {...svg}>
        <Sky id={`${id}k`} stops={[[0, '#2a4a3f'], [0.45, '#d9a574'], [1, '#f3d8a2']]} />
        <Sun id={`${id}s`} cx={1080} cy={470} r={64} halo={5} glow="#ffcf8a" />
        <path d="M0 520C240 470 460 510 720 490S1240 470 1600 510V900H0Z" fill="#315f48" />
        {[140, 300, 460, 1260, 1420, 1540].map((x, i) => (
          <Tree key={x} x={x} y={500 + (i % 2) * 6} s={1.2 + (i % 3) * 0.3} fill="#17402d" />
        ))}
        <defs>
          <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e5b37c" />
            <stop offset="0.4" stopColor="#6b8a62" />
            <stop offset="1" stopColor="#0f2f20" />
          </linearGradient>
        </defs>
        <rect y="520" width="1600" height="380" fill={`url(#${id}w)`} />
        <g fill="none" stroke="#fff0c6" strokeOpacity="0.5" strokeWidth="1.2">
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} className="ripple" style={{ animationDelay: `${i * -1.3}s` }} cx={820 + i * 60} cy={680 + i * 30} rx="170" ry="22" />
          ))}
        </g>
        <Lotus x={420} y={700} s={2.1} />
        <Lotus x={900} y={790} s={2.9} />
        <Lotus x={1240} y={640} s={1.6} />
        <Lotus x={700} y={600} s={1.1} />
        <Lotus x={1450} y={760} s={2.1} />
      </svg>
    )

  if (kind === 'heritage') {
    const arches = [-2, -1, 0, 1, 2]
    return (
      <svg {...svg}>
        <defs>
          <pattern id={`${id}j`} width="40" height="40" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#6b4a24" strokeOpacity="0.5" strokeWidth="1">
              <path d="M20 0L40 20L20 40L0 20Z" />
              <circle cx="20" cy="20" r="8" />
              <path d="M20 12V28M12 20H28" />
            </g>
          </pattern>
          <clipPath id={`${id}c`}>
            <circle cx="800" cy="420" r="250" />
          </clipPath>
        </defs>
        <Sky id={`${id}k`} stops={[[0, '#1b3a2c'], [0.55, '#caa062'], [1, '#f1d595']]} />
        <Sun id={`${id}s`} cx={800} cy={420} r={250} halo={1.9} color="#f6dc9c" glow="#f2c97a" />
        <circle cx="800" cy="420" r="250" fill={`url(#${id}j)`} clipPath={`url(#${id}c)`} />
        <g fill="none" stroke="#c5a15b" strokeOpacity="0.55" strokeWidth="1.2">
          <circle cx="800" cy="420" r="272" />
          <circle cx="800" cy="420" r="286" strokeDasharray="2 8" />
        </g>
        <path d="M0 640H1600V900H0Z" fill="#0b2418" />
        {arches.map((n) => {
          const w = n === 0 ? 340 : 250 - Math.abs(n) * 20
          const h = n === 0 ? 560 : 440 - Math.abs(n) * 40
          const x = 800 + n * 330 - w / 2
          return <Arch key={n} x={x} y={660} w={w} h={h} fill="#06160e" />
        })}
        <Arch x={630} y={660} w={340} h={560} fill="none" />
        <g stroke="#c5a15b" strokeOpacity="0.18" fill="none">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${200 + i * 150} 900L${600 + i * 50} 690`} />
          ))}
          <path d="M0 740H1600M0 800H1600M0 870H1600" />
        </g>
      </svg>
    )
  }

  if (kind === 'garden') {
    const r = seeded(23)
    const leaves = Array.from({ length: 120 }, () => ({ x: r() * 1700 - 50, y: r() * 340 - 40, rx: 40 + r() * 50, ry: 14 + r() * 18, a: r() * 180 }))
    const bokeh = Array.from({ length: 16 }, () => ({ x: 200 + r() * 1200, y: 200 + r() * 450, r: 10 + r() * 26, d: r() * -9 }))
    return (
      <svg {...svg}>
        <Sky id={`${id}k`} stops={[[0, '#1a3d2c'], [0.4, '#4a7a52'], [1, '#c3c882']]} />
        <path d="M0 560C300 520 600 560 900 540S1400 520 1600 556V900H0Z" fill="#2d6548" />
        <defs>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff0b8" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff0b8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g style={{ mixBlendMode: 'screen' }} fill={`url(#${id}b)`}>
          <path d="M1180 0L1320 0L760 900L560 900Z" />
          <path d="M1400 0L1480 0L1130 900L1020 900Z" opacity="0.7" />
          <path d="M960 0L1030 0L420 900L350 900Z" opacity="0.6" />
        </g>
        {bokeh.map((b, i) => (
          <circle key={i} className="bokeh" style={{ animationDelay: `${b.d}s` }} cx={b.x} cy={b.y} r={b.r} fill="#ffeaa6" opacity="0.3" />
        ))}
        <g fill="#0c2a1c">
          {leaves.map((l, i) => (
            <ellipse key={i} cx={l.x} cy={l.y} rx={l.rx} ry={l.ry} transform={`rotate(${l.a} ${l.x} ${l.y})`} opacity={0.88} />
          ))}
        </g>
        <path d="M720 900C760 820 640 780 700 720S780 640 800 600L880 600C860 650 960 700 900 760S860 840 980 900Z" fill="#e8ddc9" opacity="0.4" />
        <g fill="#e8ddc9" opacity="0.5">
          <ellipse cx="800" cy="860" rx="90" ry="18" />
          <ellipse cx="830" cy="780" rx="68" ry="13" />
          <ellipse cx="800" cy="715" rx="50" ry="10" />
          <ellipse cx="846" cy="660" rx="36" ry="7" />
        </g>
        <path d="M0 800C300 770 560 820 880 800S1360 770 1600 810V900H0Z" fill="#0a2418" opacity="0.9" />
      </svg>
    )
  }

  // belong: a path through open land towards a single banyan at golden hour
  return (
    <svg {...svg}>
      <Sky id={`${id}k`} stops={[[0, '#102b20'], [0.4, '#4b6b49'], [0.7, '#d5a869'], [1, '#f4d79c']]} />
      <Sun id={`${id}s`} cx={620} cy={520} r={74} halo={6} glow="#ffcf88" />
      <Rays cx={620} cy={520} id={`${id}r`} count={10} />
      <Mist y={600} opacity={0.2} />
      <path d="M0 620C240 560 480 610 760 580S1260 560 1600 610V900H0Z" fill="#3c6b4d" opacity="0.9" />
      <path d="M0 700C300 650 600 710 900 676S1360 650 1600 700V900H0Z" fill="#24523a" />
      <Banyan x={1140} y={690} s={0.7} fill="#0a2016" />
      <path d="M690 690C720 730 560 780 520 830C490 866 380 886 300 900L1020 900C990 870 880 840 860 800C830 750 780 720 740 690Z" fill="#f1e1b5" opacity="0.35" />
      <path d="M0 830C300 800 560 850 880 830S1360 800 1600 840V900H0Z" fill="#0b2418" />
      <Birds stroke="#1e3a2c" y={210} items={6} />
    </svg>
  )
}
