import { cn } from '@/lib/utils'

const WIDTH = 100
const HEIGHT = 40
const PADDING = 3

interface Point {
  x: number
  y: number
}

function toPoints(values: number[]): Point[] {
  const min = Math.min(...values)
  const range = Math.max(...values) - min || 1

  return values.map((value, index) => ({
    x: (index / (values.length - 1)) * WIDTH,
    y: HEIGHT - PADDING - ((value - min) / range) * (HEIGHT - PADDING * 2),
  }))
}

/** Curva suave: cada segmento é uma bézier com controles no ponto médio de x. */
function toSmoothPath(points: Point[]): string {
  return points
    .map((point, index) => {
      if (index === 0) {
        return `M${point.x},${point.y}`
      }
      const previous = points[index - 1]
      const midX = (previous.x + point.x) / 2
      return `C${midX},${previous.y} ${midX},${point.y} ${point.x},${point.y}`
    })
    .join(' ')
}

interface SparklineProps {
  className?: string
  label: string
  values: number[]
}

/** Gráfico de linha em SVG puro, sem dependências; herda a cor via currentColor. */
export function Sparkline({ className, label, values }: SparklineProps) {
  if (values.length < 2) {
    return null
  }

  const points = toPoints(values)
  const line = toSmoothPath(points)
  const area = `${line} L${WIDTH},${HEIGHT} L0,${HEIGHT} Z`
  const last = points.at(-1)

  return (
    <div
      aria-label={label}
      className={cn('text-primary relative', className)}
      role="img"
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full mask-[linear-gradient(to_bottom,black,transparent)]"
        preserveAspectRatio="none"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      >
        <path d={area} fill="currentColor" opacity="0.3" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        preserveAspectRatio="none"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      >
        <path
          d={line}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {last ? (
        <span
          aria-hidden="true"
          className="bg-success ring-card absolute size-2.5 -translate-x-full -translate-y-1/2 rounded-full ring-2"
          style={{ left: '100%', top: `${(last.y / HEIGHT) * 100}%` }}
        />
      ) : null}
    </div>
  )
}
