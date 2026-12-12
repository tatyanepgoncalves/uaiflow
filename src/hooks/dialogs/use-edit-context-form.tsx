import type React from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { useId, useState } from 'react'
import type { Level } from '@/components/dialogs/edit-context/level-field'
import { LEVELS } from '@/components/dialogs/edit-context/level-field'
import type { UpdateUserContextBodyData } from '@/schemas/user-contexto/update-user-context'
import type { UserContext } from '@/types/user-context'

// Limites do schema do backend
export const MIN_GOAL = 1
export const MAX_GOAL = 100

interface useEditContextFormProps {
  context: UserContext
  onCancel: () => void
  onSubmit: (body: UpdateUserContextBodyData) => Promise<unknown>
}

export default function useEditContextForm({
  context,
  onSubmit,
  onCancel,
}: useEditContextFormProps) {
  const id = useId()

  const [title, setTitle] = useState(context.title)
  const [description, setDescription] = useState(context.description)
  const [currentLevel, setCurrentLevel] = useState(
    context.currentLevel as Level
  )
  const [goalLevel, setGoalLevel] = useState(context.goalLevel as Level)
  const [dailyGoal, setDailyGoal] = useState(String(context.dailyGoalChunks))
  const [interests, setInterests] = useState(context.interests ?? [])
  const [newInterest, setNewInterest] = useState('')

  const goalNumber = Number(dailyGoal)
  const isGoalValid =
    Number.isInteger(goalNumber) &&
    goalNumber >= MIN_GOAL &&
    goalNumber <= MAX_GOAL
  const isGoalBelowCurrent =
    LEVELS.indexOf(goalLevel) < LEVELS.indexOf(currentLevel)

  // Só o que mudou vai no PATCH
  const body = {} as UpdateUserContextBodyData
  if (title.trim() !== context.title) {
    body.title = title.trim()
  }
  if (description.trim() !== context.description) {
    body.description = description.trim()
  }
  if (currentLevel !== context.currentLevel) {
    body.currentLevel = currentLevel
  }
  if (goalLevel !== context.goalLevel) {
    body.goalLevel = goalLevel
  }
  if (isGoalValid && goalNumber !== context.dailyGoalChunks) {
    body.dailyGoalChunks = goalNumber
  }
  if (JSON.stringify(interests) !== JSON.stringify(context.interests ?? [])) {
    body.interests = interests
  }

  const hasChanges = Object.keys(body).length > 0
  const canSubmit = hasChanges && title.trim() !== '' && isGoalValid

  function addInterest() {
    const value = newInterest.trim()
    if (value && !interests.includes(value)) {
      setInterests([...interests, value])
    }
    setNewInterest('')
  }

  function handleInterestKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      addInterest()
    }
  }

  function handleRemoveInterest(event: React.MouseEvent<HTMLButtonElement>) {
    const { value } = event.currentTarget
    setInterests(interests.filter((item) => item !== value))
  }

  function handleTitleChange(event: ChangeEvent<HTMLInputElement>) {
    setTitle(event.target.value)
  }

  function handleDescriptionChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setDescription(event.target.value)
  }

  function handleDailyGoalChange(event: ChangeEvent<HTMLInputElement>) {
    setDailyGoal(event.target.value)
  }

  function handleNewInterestChange(event: ChangeEvent<HTMLInputElement>) {
    setNewInterest(event.target.value)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!canSubmit) {
      return
    }
    try {
      await onSubmit(body)
      onCancel()
    } catch {
      // o toast de erro já é exibido pelo hook; o dialog continua aberto
    }
  }

  return {
    handleSubmit,
    id,
    handleDailyGoalChange,
    handleDescriptionChange,
    handleInterestKeyDown,
    handleNewInterestChange,
    title,
    setTitle,
    description,
    setDescription,
    goalLevel,
    setGoalLevel,
    setCurrentLevel,
    isGoalBelowCurrent,
    handleRemoveInterest,
    handleTitleChange,
    currentLevel,
    isGoalValid,
    dailyGoal,
    newInterest,
    addInterest,
    canSubmit,
    interests,
    setInterests,
  }
}
