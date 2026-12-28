import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { AccentOption } from '@/types/languages'

interface ListAccentProps {
  dialects: AccentOption[]
  label?: string
}

export default function ListAccent({
  dialects,
  label = 'Sotaque',
}: ListAccentProps) {
  return (
    <Tooltip>
      <div className="flex flex-wrap gap-2">
        {dialects.map((dialect) => (
          <fieldset
            aria-label={`${label} ${dialect.label}`}
            key={dialect.value}
          >
            <TooltipTrigger>{dialect.label}</TooltipTrigger>
            <TooltipContent>
              <p>{dialect.description}</p>
            </TooltipContent>
          </fieldset>
        ))}
      </div>
    </Tooltip>
  label = 'Sotaques',
}: ListAccentProps) {
  return (
    <fieldset aria-label={label} className="flex flex-wrap gap-3">
      {dialects.map((dialect) => (
        <div
          className="border-border/80 bg-muted/40 text-muted-foreground animate-fade-up has-focus-visible:ring-ring flex cursor-pointer items-center gap-2 rounded-full px-2 py-0.5 text-xs dark:bg-zinc-900/55"
          key={dialect.value}
        >
          <h3 className="font-bold tracking-tight">{dialect.flag}</h3>
          <p>{dialect.label}</p>
        </div>
      ))}
    </fieldset>
  )
}
