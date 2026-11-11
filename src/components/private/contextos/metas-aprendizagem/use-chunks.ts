import { useCallback, useState } from 'react'

export default function useChunks() {
  // Meta Diária de Chunks
  const [dailyGoalChunks, setDailyGoalChunks] = useState<number>(10)

  // Handlers para Meta de Chunks
  const handleIncreaseGoal = useCallback(() => {
    setDailyGoalChunks((prev) => Math.min(prev + 1, 100))
  }, [])

  const handleDecreaseGoal = useCallback(() => {
    setDailyGoalChunks((prev) => Math.max(prev - 1, 1))
  }, [])

  const handleSelectPresetGoal = useCallback((goal: number) => {
    setDailyGoalChunks(goal)
  }, [])

  return {
    dailyGoalChunks,
    handleDecreaseGoal,
    handleIncreaseGoal,
    handleSelectPresetGoal,
    setDailyGoalChunks,
  }
}
