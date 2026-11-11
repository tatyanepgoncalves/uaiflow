export const SENTENCE_STATUS_MAP: Record<
  string,
  { label: string; badgeClass: string }
> = {
  APPROVED: {
    badgeClass:
      'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    label: 'Aprovado',
  },
  GRAMMAR_CORRECTION: {
    badgeClass:
      'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    label: 'Correção Gramatical',
  },
  NATIVE_FLUENCY_APPROVED: {
    badgeClass:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    label: 'Fluência Nativa Aprovada',
  },
  NEEDS_REFINEMENT: {
    badgeClass:
      'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    label: 'Sugestão de Naturalidade',
  },
  OFF_TARGET_CHUNK: {
    badgeClass:
      'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    label: 'Ajustar Uso do Chunk',
  },
}
