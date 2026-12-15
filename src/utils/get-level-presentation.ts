interface LevelPresentation {
  badgeLabel: string | null
  nodeTone: string
}

export function getLevelPresentation(
  isCurrent: boolean,
  isGoal: boolean,
  isPassed: boolean,
  isOnPathToGoal: boolean
): LevelPresentation {
  if (isCurrent && isGoal) {
    return {
      nodeTone:
        'border-2 border-violet-300 bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-600/30 ring-4 ring-purple-500/20',
      badgeLabel: 'Atual · Meta',
    }
  }

  if (isCurrent) {
    return {
      nodeTone:
        'border-2 border-purple-300 bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-600/30 ring-4 ring-purple-500/20',
      badgeLabel: 'Nível atual',
    }
  }

  if (isGoal) {
    return {
      nodeTone:
        'border-2 border-violet-500 bg-violet-500/15 text-violet-800 dark:border-violet-400 dark:bg-violet-500/20 dark:text-violet-200',
      badgeLabel: 'Sua meta',
    }
  }

  if (isPassed) {
    return {
      nodeTone:
        'border-2 border-purple-500/40 bg-purple-500/15 text-purple-800 dark:border-violet-400/40 dark:bg-violet-500/20 dark:text-violet-200',
      badgeLabel: 'Concluído',
    }
  }

  if (isOnPathToGoal) {
    return {
      nodeTone:
        'border-2 border-purple-500/25 bg-card text-zinc-700 dark:border-violet-400/25 dark:text-zinc-300',
      badgeLabel: 'No caminho',
    }
  }

  return {
    nodeTone:
      'border-2 border-dashed border-zinc-300 bg-card text-zinc-400 dark:border-zinc-700 dark:text-zinc-500',
    badgeLabel: null,
  }
}
