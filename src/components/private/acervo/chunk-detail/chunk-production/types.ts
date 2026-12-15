export interface ProductionSentence {
  createdAt?: string
  feedback?: string | null
  grammarTag?: string | null
  id: string
  nativeSuggestion?: string | null
  score?: number | null
  sentence?: string
  status?: string | null
}

export const STATUS_LABEL: Record<string, string> = {
  NATIVE_FLUENCY_APPROVED: 'Fluência nativa',
  APPROVED: 'Aprovada',
  NEEDS_REFINEMENT: 'Precisa refinar',
  GRAMMAR_CORRECTION: 'Correção gramatical',
  OFF_TARGET_CHUNK: 'Fora do chunk',
}

export const STATUS_TONE: Record<string, string> = {
  NATIVE_FLUENCY_APPROVED:
    'border border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
  APPROVED:
    'border border-purple-500/30 bg-purple-500/12 text-purple-800 dark:border-violet-400/30 dark:bg-violet-500/20 dark:text-violet-200',
  NEEDS_REFINEMENT:
    'border border-amber-500/30 bg-amber-500/12 text-amber-800 dark:text-amber-300',
  GRAMMAR_CORRECTION:
    'border border-violet-500/30 bg-violet-500/12 text-violet-800 dark:border-purple-400/30 dark:bg-purple-500/20 dark:text-purple-200',
  OFF_TARGET_CHUNK:
    'border border-destructive/30 bg-destructive/12 text-destructive',
}

export const FALLBACK_TONE =
  'border-border/80 bg-muted/60 text-muted-foreground border'
