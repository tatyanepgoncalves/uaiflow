// use-difficulties-chunks.ts
import type React from 'react'
import { useCallback, useState } from 'react'
import { PRESET_GOALS } from '../data'

export default function useGoals() {
  const [favoriteGoals, setFavoriteGoals] = useState<string[]>([])
  const [customGoals, setCustomGoals] = useState<string[]>([])
  const [customGoal, setCustomGoal] = useState<string>('')

  const handleCustomGoalChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setCustomGoal(e.target.value)
    },
    []
  )

  const addCustomGoal = useCallback(() => {
    setCustomGoal((currentGoal) => {
      const trimmed = currentGoal.trim()

      if (!trimmed) {
        return currentGoal
      }

      setCustomGoals((prev) =>
        prev.includes(trimmed) || PRESET_GOALS.includes(trimmed)
          ? prev
          : [...prev, trimmed]
      )

      setFavoriteGoals((prev) =>
        prev.includes(trimmed) ? prev : [...prev, trimmed]
      )

      return ''
    })
  }, [])

  const toggleGoal = (goal: string) => {
    setFavoriteGoals((prev) =>
      prev.includes(goal)
        ? prev.filter((item) => item !== goal)
        : [...prev, goal]
    )
  }

  // Handler estável para a tecla Enter
  const handleKeyDownGoal = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        addCustomGoal()
      }
    },
    [addCustomGoal]
  )

  // Combina os tópicos predefinidos com os criados pelo utilizador
  const allGoals = [...PRESET_GOALS, ...customGoals]

  // Validação de navegação
  const isStepValidTheme = favoriteGoals.length > 0

  return {
    addCustomGoal,
    allGoals,
    customGoal,
    customGoals,
    favoriteGoals,
    handleCustomGoalChange,
    handleKeyDownGoal,
    isStepValidTheme,
    setCustomGoal,
    setCustomGoals,
    setFavoriteGoals,
    toggleGoal,
  }
}
