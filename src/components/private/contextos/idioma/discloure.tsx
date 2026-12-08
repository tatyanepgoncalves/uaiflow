import { ChevronDown, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface DisclosureProps {
  children: ReactNode
  className?: string
  defaultOpen?: boolean
  title: string
}

export default function Disclosure({
  children,
  className,
  defaultOpen = false,
  title,
}: DisclosureProps) {
  return (
    <details
      className={cn(
        'group bg-surface-container-low open:bg-surface-container dark:bg-primary-600/20 rounded-xl transition-colors',
        className
      )}
      open={defaultOpen}
    >
      <summary className="focus-visible:ring-ring hover:bg-surface-container border-input flex cursor-pointer list-none items-center gap-2 rounded-md border px-4 py-3 outline-none select-none group-open:hover:bg-transparent focus-visible:ring-2 [&::-webkit-details-marker]:hidden">
        <Plus
          aria-hidden="true"
          className="text-primary-700 dark:text-secondary-300 size-4 shrink-0 transition-transform group-open:rotate-45"
        />
        <span className="text-heading-primary text-sm font-semibold">
          {title}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="text-description-primary ml-auto size-4 shrink-0 transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="px-4 pb-4">{children}</div>
    </details>
  )
}
