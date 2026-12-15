export function getLabelTone(isCurrent: boolean, isGoal: boolean): string {
  if (isCurrent) {
    return 'text-purple-700 dark:text-violet-300'
  }

  if (isGoal) {
    return 'text-violet-700 dark:text-violet-300'
  }

  return 'text-muted-foreground'
}
