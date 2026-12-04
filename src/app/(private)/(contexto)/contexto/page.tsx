'use client'

import LeftColumn from '@/components/private/contextos/left-column'
import TitleSuperior from '@/components/private/contextos/title-superior'
import { useUserContextFlow } from '@/components/private/contextos/user-context-flow-provider'
import { Tabs } from '@/components/ui/tabs'

export default function Contexto() {
  const flow = useUserContextFlow()

  return (
    <section className="flex w-full items-center justify-center p-4 md:px-6 lg:px-8">
      <div className="min-3xl:max-w-full flex w-full max-w-7xl items-center">
        <Tabs
          className="w-full space-y-4"
          onValueChange={flow.setActiveTab}
          value={flow.activeTab}
        >
          <TitleSuperior value={flow.activeTab} />

          <LeftColumn flow={flow} />
        </Tabs>
      </div>
    </section>
  )
}
