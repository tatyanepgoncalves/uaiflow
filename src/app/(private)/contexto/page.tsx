'use client'

import BottomContext from '@/components/private/contextos/bottom-context'
import LeftColumn from '@/components/private/contextos/left-column'
import RightColumn from '@/components/private/contextos/right-column'
import TitleSuperior from '@/components/private/contextos/title-superior'
import { Tabs } from '@/components/ui/tabs'
import useContextPage from '@/hooks/contexts/use-context-page'

export default function Contexto() {
  const { activeTab, setActiveTab } = useContextPage()

  return (
    <section className="flex w-full items-center justify-center p-4 md:px-6 lg:px-8">
      <div className="flex w-full items-center border max-[1600px]:max-w-350">
        <Tabs
          className="w-full gap-4 md:gap-6 lg:gap-8"
          onValueChange={setActiveTab}
          value={activeTab}
        >
          <TitleSuperior onValueChange={setActiveTab} value={activeTab} />
          <LeftColumn />
          <RightColumn />
          <BottomContext />
        </Tabs>
      </div>
    </section>
  )
}
