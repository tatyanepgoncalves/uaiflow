import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  highlight?: boolean
  hint?: string
  icon: LucideIcon
  label: string
  value: string
}

export default function StatCard({
  highlight = false,
  hint,
  icon: Icon,
  label,
  value,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'group bg-card relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-950/5 dark:hover:shadow-purple-950/30',
        highlight
          ? 'via-card border-purple-500/45 bg-linear-to-br from-purple-500/10 to-violet-500/5 dark:border-violet-400/40 dark:from-purple-500/15 dark:via-zinc-950 dark:to-violet-500/10'
          : 'border-border/90 hover:border-purple-500/30 dark:border-zinc-800/90'
      )}
    >
      {/* Linha de brilho superior */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-purple-500/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100',
          highlight && 'opacity-100'
        )}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            {label}
          </p>
          <p
            className={cn(
              'truncate text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl',
              highlight
                ? 'bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-300 dark:to-violet-200'
                : 'text-card-foreground'
            )}
          >
            {value}
          </p>
        </div>

        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105',
            highlight
              ? 'bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-sm shadow-purple-600/30'
              : 'bg-purple-500/10 text-purple-700 dark:bg-violet-500/15 dark:text-violet-300'
          )}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
      </div>

      {hint ? (
        <p className="text-muted-foreground mt-3 flex items-center gap-1.5 text-xs">
          {highlight ? (
            <span className="size-1.5 rounded-full bg-purple-500" />
          ) : null}
          <span className="truncate">{hint}</span>
        </p>
      ) : null}
    </div>
  )
}
