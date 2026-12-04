import { ChevronDown, Plus } from 'lucide-react'
import type { ReactNode } from 'react'

interface DisclosureProps {
  children: ReactNode
  title: string
}

export default function Disclosure({ children, title }: DisclosureProps) {
  return (
    <details className="group border-border dark:border-outline-variant/40 rounded-xl border border-dashed">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <Plus className="text-primary-700 dark:text-secondary-400 size-4" />
        <span className="text-heading-primary text-xs font-bold">{title}</span>
        <ChevronDown className="text-description-primary ml-auto size-4 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  )
}
