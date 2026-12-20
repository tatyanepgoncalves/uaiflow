import type { ChangeEvent, FocusEvent, MouseEvent } from 'react'
import { useEffect, useState } from 'react'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'
import type { ActivationMode } from './clamp-goal'
import { clampGoal, MAX_GOAL, MIN_GOAL } from './clamp-goal'
import DailySection from './daily-section'
import GoalSection from './goal-section'

interface RitmoSectionProps {
  flow: UserContextFlow
}

export default function RitmoSection({ flow }: RitmoSectionProps) {
  const {
    dailyGoalChunks,
    handleDecreaseGoal,
    handleIncreaseGoal,
    handleSelectPresetGoal,
    setDailyGoalChunks,
  } = flow.chunksFlow
  const { activationMode, setActivationMode } = flow

  const [goalInput, setGoalInput] = useState(String(dailyGoalChunks))

  useEffect(() => {
    setGoalInput(String(dailyGoalChunks))
  }, [dailyGoalChunks])

  function handleGoalChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.currentTarget.value
    setGoalInput(raw)

    const parsed = Number(raw)
    if (raw !== '' && parsed >= MIN_GOAL && parsed <= MAX_GOAL) {
      setDailyGoalChunks(Math.round(parsed))
    }
  }

  function handleGoalBlur(event: FocusEvent<HTMLInputElement>) {
    const parsed = Number(event.currentTarget.value)
    const next = Number.isNaN(parsed) ? dailyGoalChunks : clampGoal(parsed)
    setDailyGoalChunks(next)
    setGoalInput(String(next))
  }

  function handlePreset(event: MouseEvent<HTMLButtonElement>) {
    handleSelectPresetGoal(Number(event.currentTarget.value))
  }

  function handleModeChange(event: ChangeEvent<HTMLInputElement>) {
    setActivationMode(event.currentTarget.value as ActivationMode)
  }

  return (
    <section className="grid grid-cols-1 items-stretch gap-6 xl:gap-8">
      <GoalSection
        dailyGoalChunks={dailyGoalChunks}
        goalInput={goalInput}
        handleDecreaseGoal={handleDecreaseGoal}
        handleGoalBlur={handleGoalBlur}
        handleGoalChange={handleGoalChange}
        handleIncreaseGoal={handleIncreaseGoal}
        handlePreset={handlePreset}
      />

      <DailySection
        activationMode={activationMode}
        handleModeChange={handleModeChange}
      />
    </section>
  )
}
