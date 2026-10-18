'use client'

import useUserContext from '@/components/private/contexto/use-user-context'
import LeftColumn from '@/components/private/contextos/left-column'
import RightColumn from '@/components/private/contextos/right-column'
import TitleSuperior from '@/components/private/contextos/title-superior'
import { Tabs } from '@/components/ui/tabs'
import useContextPage from '@/hooks/contexts/use-context-page'

export default function Contexto() {
  const { activeTab, setActiveTab } = useContextPage()
  const flow = useUserContext()

  return (
    <section className="flex w-full items-center justify-center p-4 md:px-6">
      <div className="flex w-full items-center max-[1600px]:max-w-400">
        <Tabs
          className="w-full space-y-4 md:space-y-6"
          onValueChange={setActiveTab}
          value={activeTab}
        >
          <TitleSuperior onValueChange={setActiveTab} value={activeTab} />

          {/* Grid com altura dinâmica que se ajusta em telas maiores sem barras de rolagem */}
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
            <LeftColumn />
            <RightColumn
              activationMode={flow.activationMode}
              dailyGoalChunks={flow.dailyGoalChunks}
              setActivationMode={flow.setActivationMode}
              setDailyGoalChunks={flow.setDailyGoalChunks}
            />
          </div>
        </Tabs>
      </div>
    </section>
  )
}
