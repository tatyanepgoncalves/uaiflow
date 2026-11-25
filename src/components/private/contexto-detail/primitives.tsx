import type { ComponentProps, ElementType } from 'react'
import { TONE } from '@/lib/context-detail/tone'
import type { Tone } from '@/lib/context-detail/types'
import { cn } from '@/lib/utils'

interface SurfaceProps extends ComponentProps<'div'> {
  as?: ElementType
}

/** Superfície padrão (card) da página: um único lugar para raio, borda e fundo. */
export function Surface({
  as: Component = 'div',
  className,
  ...props
}: SurfaceProps) {
  return (
    <Component
      className={cn(
        'border-input bg-card rounded-2xl border shadow-sm',
        className
      )}
      {...props}
    />
  )
}

interface PillProps extends ComponentProps<'span'> {
  tone?: Tone
}

/** Chip/badge semântico, colorido por tom (funciona em light e dark). */
export function Pill({ className, tone = 'neutral', ...props }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        TONE[tone].soft,
        className
      )}
      {...props}
    />
  )
}
