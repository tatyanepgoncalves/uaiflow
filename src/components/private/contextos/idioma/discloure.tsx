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
        'group border-border/80 bg-muted/40 w-full rounded-2xl border transition-all open:border-purple-500/35 open:bg-purple-500/8 dark:border-zinc-800/90 dark:bg-zinc-900/50 dark:open:border-violet-400/35 dark:open:bg-violet-500/10',
        className
      )}
      open={defaultOpen}
    >
      <summary className="focus-visible:ring-ring hover:text-foreground flex cursor-pointer list-none items-center gap-2.5 rounded-2xl px-4 py-3 text-left outline-none select-none focus-visible:ring-2 [&::-webkit-details-marker]:hidden">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-purple-500/25 bg-purple-500/10 text-purple-700 transition-colors dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
          <Plus
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-45"
          />
        </span>

        <span className="text-card-foreground text-xs font-semibold sm:text-sm">
          {title}
        </span>

        <ChevronDown
          aria-hidden="true"
          className="text-muted-foreground ml-auto size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>

      <div className="border-border/60 border-t px-4 pt-4 pb-4">{children}</div>
    </details>
  )
}
