'use client'

import ButtonTabs from '../button-tabs'
import RightColumn from '../right-column'
import useUserContext from '../use-user-context'
import Chunks from './chunks'
import Metas from './metas'
import useChunks from './use-chunks'

export default function MetasAprendizagem() {
  const flow = useUserContext()
  const chunks = useChunks()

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
        dailyGoalChunks={chunks.dailyGoalChunks}
        handleDecreaseGoal={chunks.handleDecreaseGoal}
        handleIncreaseGoal={chunks.handleIncreaseGoal}
        handleSelectPresetGoal={chunks.handleSelectPresetGoal}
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
        isLastTab={flow.isFirstTab}
        isNextDisabled={flow.isNextDisabled}
      />
    </section>
  )
}
