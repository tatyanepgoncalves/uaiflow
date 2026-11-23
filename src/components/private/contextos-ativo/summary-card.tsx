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
    <article className="border-border bg-card relative min-w-0 overflow-hidden rounded-2xl border p-4 shadow-sm dark:border-white/10">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-muted-foreground text-sm">{label}</h2>
        <Icon aria-hidden="true" className="text-primary size-5 shrink-0" />
      </div>
      <div className="text-foreground mt-2 font-semibold">{children}</div>
      <p className="text-muted-foreground mt-1 text-sm">{detail}</p>
      <span
        aria-hidden="true"
        className="bg-primary/5 absolute -right-2 -bottom-5 size-14 rounded-full"
      />
    </article>
  )
}
