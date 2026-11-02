export const TYPE_CHUNK_MAP: Record<
  string,
  { label: string; badgeClass: string }
> = {
  CHUNK: {
    badgeClass:
      'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/2<PASSWORD>',
    label: 'Chunk',
  },
  COLLOCATION: {
    badgeClass:
      'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    label: 'Collocation',
  },
  'FIXED PHRASE': {
    badgeClass:
      'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    label: 'Frase Fixa',
  },
  IDIOM: {
    badgeClass:
      'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
    label: 'Expressão idiomática',
  },
  'PHRASAL VERB': {
    badgeClass:
      'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20',
    label: 'Verbo Frasal',
  },
}
