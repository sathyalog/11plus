import type { Figure, ShapeSpec } from '@/data/types'
import { cn } from '@/lib/utils'

const INK = '#1f1b3a'
const FILL = { none: '#ffffff', black: INK, grey: '#b9b5d6' }

function poly(cx: number, cy: number, r: number, n: number, start = -90) {
  return Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 / n) * i) * Math.PI) / 180
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
  }).join(' ')
}
function starPts(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const rr = i % 2 === 0 ? r : r * 0.45
    const a = ((-90 + 36 * i) * Math.PI) / 180
    return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`
  }).join(' ')
}

function Shape({ s }: { s: ShapeSpec }) {
  const x = s.x ?? 50
  const y = s.y ?? 50
  const r = (s.size ?? 0.6) * 50
  const common = {
    fill: FILL[s.fill ?? (s.k === 'dot' ? 'black' : 'none')],
    stroke: INK,
    strokeWidth: 3,
    strokeDasharray: s.dash ? '5 4' : undefined,
    strokeLinejoin: 'round' as const,
  }
  const t = s.rot ? `rotate(${s.rot} ${x} ${y})` : undefined
  switch (s.k) {
    case 'circle': return <circle cx={x} cy={y} r={r} {...common} />
    case 'dot': return <circle cx={x} cy={y} r={r} {...common} strokeWidth={1} />
    case 'square': return <rect x={x - r} y={y - r} width={r * 2} height={r * 2} transform={t} {...common} />
    case 'triangle': return <polygon points={`${x},${y - r} ${x + r * 0.95},${y + r * 0.8} ${x - r * 0.95},${y + r * 0.8}`} transform={t} {...common} />
    case 'diamond': return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} transform={t} {...common} />
    case 'star': return <polygon points={starPts(x, y, r)} transform={t} {...common} />
    case 'pentagon': return <polygon points={poly(x, y, r, 5)} transform={t} {...common} />
    case 'hexagon': return <polygon points={poly(x, y, r, 6, 0)} transform={t} {...common} />
    case 'cross': return (
      <g transform={t}>
        <rect x={x - r * 0.3} y={y - r} width={r * 0.6} height={r * 2} {...common} />
        <rect x={x - r} y={y - r * 0.3} width={r * 2} height={r * 0.6} {...common} />
      </g>
    )
    case 'arrow': return (
      <g transform={t} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1={x} y1={y + r} x2={x} y2={y - r} />
        <polyline points={`${x - r * 0.5},${y - r * 0.4} ${x},${y - r} ${x + r * 0.5},${y - r * 0.4}`} />
      </g>
    )
  }
}

export function FigureSvg({ figure, size = 84, className }: { figure: Figure; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} role="img" aria-label="shape puzzle picture">
      {figure.shapes.map((s, i) => <Shape key={i} s={s} />)}
    </svg>
  )
}

export function FigureBox({ figure, size = 84, unknown, className }: { figure?: Figure; size?: number; unknown?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-1', className)}>
      <div className={cn('rounded-lg border-2 bg-white', unknown ? 'border-dashed border-secondary bg-secondary/10' : 'border-border')} style={{ width: size + 8, height: size + 8 }}>
        {unknown || !figure ? (
          <div className="flex h-full items-center justify-center text-3xl font-extrabold text-secondary">?</div>
        ) : (
          <FigureSvg figure={figure} size={size} className="m-1" />
        )}
      </div>
      {figure?.label && <div className="text-sm font-extrabold tracking-widest text-foreground">{figure.label}</div>}
    </div>
  )
}
