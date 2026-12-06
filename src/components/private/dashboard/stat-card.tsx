import { cn } from '@/lib/utils'

interface StatCardProps {
  highlight?: boolean
  hint?: string
  label: string
  value: string
}

export default function StatCard({
  highlight = false,
  hint,
  label,
  value,
}: StatCardProps) {
  return (
    <div className="bg-card space-y-2 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
      <p className="text-description-primary text-sm">{label}</p>
      <p
        className={cn(
          'text-3xl font-bold tracking-tight tabular-nums',
          highlight
            ? 'text-primary-700 dark:text-secondary-300'
            : 'text-heading-primary'
        )}
      >
        {value}
      </p>
      {hint ? <p className="text-text-tertiary text-xs">{hint}</p> : null}
    </div>
  )
}
