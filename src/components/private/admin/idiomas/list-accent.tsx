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
  )
}
