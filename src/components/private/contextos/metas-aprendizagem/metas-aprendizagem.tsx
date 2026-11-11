'use client'

import ButtonTabs from '../button-tabs'
import RightColumn from '../right-column'
import type { UserContextFlow } from '../use-user-context'
import Chunks from './chunks'

export default function MetasAprendizagem({ flow }: { flow: UserContextFlow }) {
  return (
    <section className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Chunks
        dailyGoalChunks={flow.chunksFlow.dailyGoalChunks}
        handleDecreaseGoal={flow.chunksFlow.handleDecreaseGoal}
        handleIncreaseGoal={flow.chunksFlow.handleIncreaseGoal}
        handleSelectPresetGoal={flow.chunksFlow.handleSelectPresetGoal}
      />

      <RightColumn
        activationMode={flow.activationMode}
        dailyGoalChunks={flow.dailyGoalChunks}
        setActivationMode={flow.setActivationMode}
        setDailyGoalChunks={flow.setDailyGoalChunks}
      />

      {/* BLOCO 4: Navegação por Abas / Botões de Ação (12 colunas) */}
      <ButtonTabs
        className="w-full lg:col-span-12"
        handleBackTab={flow.handleBackTab}
        handleNextTab={flow.handleNextTab}
        isLastTab={flow.isLastTab}
        isNextDisabled={flow.isNextDisabled}
      />
    </section>
  )
}
