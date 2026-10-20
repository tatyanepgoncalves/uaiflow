'use client'

import LeftColumn from '@/components/private/contextos/left-column'
import TitleSuperior from '@/components/private/contextos/title-superior'
import { Tabs } from '@/components/ui/tabs'
import useContextPage from '@/hooks/contexts/use-context-page'

export default function Contexto() {
  const { activeTab, setActiveTab } = useContextPage()

  return (
    <section className="flex w-full items-center justify-center p-4 md:px-6">
      <div className="flex w-full items-center max-[1600px]:max-w-400">
        <Tabs
          className="w-full space-y-4"
          onValueChange={setActiveTab}
          value={activeTab}
        >
          <TitleSuperior onValueChange={setActiveTab} value={activeTab} />

          <LeftColumn />
        </Tabs>
      </div>
    </section>
  )
}
