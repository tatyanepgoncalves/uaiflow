export const MIN_GOAL = 1
export const MAX_GOAL = 100
export const GOAL_PRESETS = [5, 10, 15, 20, 30]

export function clampGoal(value: number) {
  return Math.min(MAX_GOAL, Math.max(MIN_GOAL, Math.round(value)))
}
