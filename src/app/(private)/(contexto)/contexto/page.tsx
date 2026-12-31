'use client'

import LeftColumn from '@/components/private/contextos/left-column'
import TitleSuperior from '@/components/private/contextos/title-superior'
import { Tabs } from '@/components/ui/tabs'
import { useUserContextFlow } from '@/providers/user-context-flow-provider'

export const metadata: Metadata = {
  title: 'Contextos | UAIFlow',
  description: 'Cadastro de contextos no UAIFlow',
}

export default function Contexto() {
  const flow = useUserContextFlow()

  return (
    <section className="flex w-full flex-1 justify-center px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex w-full max-w-7xl items-start md:items-center md:justify-center 2xl:max-w-full">
        <Tabs
          className="w-full space-y-6 md:max-w-5xl"
          onValueChange={flow.handleSelectTab}
          value={flow.activeTab}
        >
          <TitleSuperior
            isStepAccessible={flow.isStepAccessible}
            stepCompletion={flow.stepCompletion}
            value={flow.activeTab}
          />

          <LeftColumn flow={flow} />
        </Tabs>
      </div>
    </section>
  )
}
