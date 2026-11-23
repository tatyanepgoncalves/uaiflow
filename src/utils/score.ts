export function scoreTone(score: number) {
  if (score >= 7) {
    return 'bg-success/10 text-success'
  }
  if (score >= 5) {
    return 'bg-primary/10 text-primary'
  }
  return 'bg-destructive/10 text-destructive'
}

export const sectionLabel = 'font-semibold text-muted-foreground text-xs'
