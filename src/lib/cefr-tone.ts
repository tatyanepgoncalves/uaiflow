const BASIC = 'bg-success/15 text-success-foreground dark:text-success'
const INTERMEDIATE =
  'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100'
const ADVANCED =
  'bg-tertiary-100 text-tertiary-700 dark:bg-tertiary-950/40 dark:text-tertiary-400'

export const CEFR_TONE: Record<string, string> = {
  A1: BASIC,
  A2: BASIC,
  B1: INTERMEDIATE,
  B2: INTERMEDIATE,
  C1: ADVANCED,
  C2: ADVANCED,
}

export const CEFR_TONE_FALLBACK =
  'bg-surface-container text-description-primary'
