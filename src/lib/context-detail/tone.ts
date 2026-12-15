import type { Tone } from '@/lib/context-detail/types'

interface ToneStyle {
  bar: string
  soft: string
  text: string
}

// Classes completas (não montadas por string) para o Tailwind detectá-las.
export const TONE: Record<Tone, ToneStyle> = {
  danger: {
    bar: 'bg-danger',
    soft: 'bg-danger/10 text-danger',
    text: 'text-danger',
  },
  neutral: {
    bar: 'bg-muted-foreground',
    soft: 'bg-muted text-muted-foreground',
    text: 'text-muted-foreground',
  },
  primary: {
    bar: 'bg-primary',
    soft: 'bg-primary/10 text-primary',
    text: 'text-primary',
  },
  success: {
    bar: 'bg-success',
    soft: 'bg-success/10 text-success',
    text: 'text-success',
  },
  warning: {
    bar: 'bg-warning',
    soft: 'bg-warning/10 text-warning',
    text: 'text-warning',
  },
}
