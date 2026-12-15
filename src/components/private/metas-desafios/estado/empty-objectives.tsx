import { cn } from '@/lib/utils'

interface EmptyObjectivesProps {
  compact?: boolean
  hint?: string
  text: string
}

export default function EmptyObjectives({
  compact = false,
  hint,
  text,
}: EmptyObjectivesProps) {
  return (
    <div
      className={cn(
        'text-description-primary text-center text-sm',
        compact ? 'py-4' : 'py-16'
      )}
    >
      <p className={compact ? undefined : 'text-heading-primary font-medium'}>
        {text}
      </p>
      {hint ? <p className="mt-1">{hint}</p> : null}
    </div>
  )
}
