import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface SummaryCardProps {
  children: ReactNode
  detail: string
  icon: LucideIcon
  label: string
}

export default function SummaryCard({
  children,
  detail,
  icon: Icon,
  label,
}: SummaryCardProps) {
  return (
    <div className="group border-border/90 bg-card relative min-w-0 overflow-hidden rounded-2xl border p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-500/35 hover:shadow-lg hover:shadow-purple-950/5 dark:border-zinc-800/90 dark:hover:shadow-purple-950/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-purple-500/55 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="flex items-center justify-between gap-2">
        <dt className="text-muted-foreground truncate text-xs font-semibold tracking-wide uppercase">
          {label}
        </dt>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-700 transition-transform duration-200 group-hover:scale-105 dark:bg-violet-500/15 dark:text-violet-300">
          <Icon aria-hidden="true" className="size-4" />
        </span>
      </div>

      <dd className="text-card-foreground mt-3 truncate text-2xl font-extrabold tracking-tight tabular-nums">
        {children}
      </dd>

      <p className="text-muted-foreground mt-1.5 truncate text-xs">{detail}</p>
    </div>
  )
}
