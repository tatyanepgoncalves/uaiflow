import type { BookOpen } from 'lucide-react'
import type React from 'react'

export default function SummaryCard({
  icon: Icon,
  label,
  children,
  detail,
}: {
  icon: typeof BookOpen
  label: string
  children: React.ReactNode
  detail: string
}) {
  return (
    <article className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm dark:border-white/10">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-muted-foreground text-sm">{label}</h2>
        <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
      </div>
      <div className="mt-2 font-semibold text-foreground">{children}</div>
      <p className="mt-1 text-muted-foreground text-sm">{detail}</p>
      <span
        aria-hidden="true"
        className="absolute -right-2 -bottom-5 size-14 rounded-full bg-primary/5"
      />
    </article>
  )
}
