import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface DetailProps {
  children: ReactNode
  icon: LucideIcon
  label: string
}

export default function Detail({ children, icon: Icon, label }: DetailProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-700 dark:bg-violet-500/15 dark:text-violet-300">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
        <dd className="text-card-foreground text-sm font-semibold wrap-break-word">
          {children}
        </dd>
      </div>
    </div>
  )
}
