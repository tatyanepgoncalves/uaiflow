'use client'

import type { UserContextFlow } from '../../contexto/use-user-context'
import ButtonTabs from '../button-tabs'
import RightColumn from '../right-column'
import Chunks from './chunks'
import Metas from './metas'

export default function MetasAprendizagem({ flow }: { flow: UserContextFlow }) {
  return (
    <section className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-[250px_100px_100px]">
      <Metas
        addCustomGoal={flow.goalsFlow.addCustomGoal}
        allGoals={flow.goalsFlow.allGoals}
        customGoal={flow.goalsFlow.customGoal}
        favoriteGoals={flow.goalsFlow.favoriteGoals}
        handleCustomGoalChange={flow.goalsFlow.handleCustomGoalChange}
        handleKeyDown={flow.goalsFlow.handleKeyDownGoal}
        toggleGoal={flow.goalsFlow.toggleGoal}
      />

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
        className="w-full lg:col-span-12 lg:row-start-3"
        handleBackTab={flow.handleBackTab}
        handleNextTab={flow.handleNextTab}
        isLastTab={flow.isLastTab}
        isNextDisabled={flow.isNextDisabled}
      />
    </section>
  )
}
