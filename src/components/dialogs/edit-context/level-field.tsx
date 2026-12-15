import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
export type Level = (typeof LEVELS)[number]

interface LevelFieldProps {
  classname?: string
  id: string
  label: string
  onChange: (level: Level) => void
  value: Level
}

export default function LevelField({
  id,
  label,
  onChange,
  value,
  classname,
}: LevelFieldProps) {
  function handleChange(next: string | null) {
    if (next) {
      onChange(next as Level)
    }
  }

  return (
    <div className={cn('space-y-1.5', classname)}>
      <Label className="text-heading-primary text-sm font-medium" htmlFor={id}>
        {label}
      </Label>
      <Select onValueChange={handleChange} value={value}>
        <SelectTrigger
          className="bg-surface-container h-10! w-full max-w-80 border-transparent"
          id={id}
        >
          <SelectValue>{value}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {LEVELS.map((level) => (
            <SelectItem key={level} value={level}>
              {level}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
