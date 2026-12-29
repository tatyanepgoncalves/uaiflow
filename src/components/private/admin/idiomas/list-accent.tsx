import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { AccentOption } from '@/types/languages'

interface ListAccentProps {
  dialects: AccentOption[]
  label?: string
}

function normalizeDescription(
  description?: string | string[] | null
): string[] {
  if (!description) {
    return []
  }
  if (Array.isArray(description)) {
    return description.map((line) => line.trim()).filter(Boolean)
  }
  return description
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export default function ListAccent({
  dialects,
  label = 'Sotaques',
}: ListAccentProps) {
  return (
    <TooltipProvider>
      <ul aria-label={label} className="flex flex-wrap gap-3">
        {dialects.map((dialect) => {
          const lines = normalizeDescription(dialect.description)

          const trigger = (
            <TooltipTrigger className="border-border/80 bg-muted/40 text-muted-foreground animate-fade-up has-focus-visible:ring-ring flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors hover:border-purple-500/35 hover:bg-purple-500/8 dark:bg-zinc-900/55 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12">
              {dialect.flag ? (
                <span className="font-mono text-[11px] font-bold tracking-tight text-purple-700 dark:text-violet-300">
                  {dialect.flag}
                </span>
              ) : null}
              <span>{dialect.label}</span>
            </TooltipTrigger>
          )

          if (lines.length === 0) {
            return (
              <li key={dialect.value}>
                <Tooltip>{trigger}</Tooltip>
              </li>
            )
          }

          return (
            <li key={dialect.value}>
              <Tooltip>
                {trigger}
                <TooltipContent
                  className="max-w-xs flex-col items-start space-y-1.5 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed wrap-break-word whitespace-normal"
                  side="top"
                >
                  {lines.map((line, index) => (
                    <p key={`${dialect.value}-line-${index}`}>{line}</p>
                  ))}
                </TooltipContent>
              </Tooltip>
            </li>
          )
        })}
      </ul>
    </TooltipProvider>
  )
}
