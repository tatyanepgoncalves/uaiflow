'use client'

import LeftColumn from '@/components/private/contextos/left-column'
import TitleSuperior from '@/components/private/contextos/title-superior'
import useUserContext from '@/components/private/contextos/use-user-context'
import { Tabs } from '@/components/ui/tabs'

export default function Contexto() {
  const flow = useUserContext()

  return (
    <section className="flex w-full items-center justify-center p-4 md:px-6">
      <div className="flex w-full items-center max-[1600px]:max-w-400">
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
