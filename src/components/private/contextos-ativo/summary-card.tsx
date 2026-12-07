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
    <div className="bg-card min-w-0 space-y-3 rounded-lg p-5">
      <div className="flex items-center justify-between gap-2">
        <dt className="text-description-primary text-sm">{label}</dt>
        <span className="bg-primary-100 text-primary-700 dark:bg-primary-600/40 dark:text-primary-200 flex size-8 shrink-0 items-center justify-center rounded-lg">
          <Icon aria-hidden="true" className="size-4" />
        </span>
      </div>
      <dd className="text-heading-primary truncate text-xl font-bold">
        {children}
      </dd>
      <p className="text-text-tertiary text-xs">{detail}</p>
    </div>
  )
}
