'use client'

import { TabsContent } from '@/components/ui/tabs'
import type { UserContextFlow } from '../../../hooks/contexts/criar-contexto/use-user-context'
import CEFRSection from './cefr/cefr-section'
import ContextShell from './context-shell'
import DefinicaoContent from './definicao/definicao-content'
import LanguageContent from './idioma/language-content'
import InteressesContent from './interesses/interesses-content'
import RitmoSection from './ritmo/ritmo-section'

interface LeftColumnProps {
  flow: UserContextFlow
}

export default function LeftColumn({ flow }: LeftColumnProps) {
  return (
    <section>
      <TabsContent value="contexto">
        <ContextShell flow={flow} id={1} step={1} title="Contexto">
          <DefinicaoContent flow={flow} />
        </ContextShell>
      </TabsContent>
      {/* IDIOMAS E NIVEL */}
      <TabsContent value="idioma-nivel">
        <ContextShell
          flow={flow}
          id={2}
          step={2}
          title={'Idioma & Sotaque Alvo'}
        >
          <LanguageContent flow={flow} />
        </ContextShell>
      </TabsContent>
      {/* CENÁRIO */}
      <TabsContent value="cenario">
        <ContextShell
          flow={flow}
          id={2}
          step={2}
          title="Cenário & Objetivo Comunicativo"
        >
          <InteressesContent flow={flow} />
        </ContextShell>
      </TabsContent>
      {/* CEFR */}
      <TabsContent value="cefr">
        <ContextShell
          description="Defina a distância sináptica entre o patamar de partida e o objetivo funcional pretendido."
          flow={flow}
          id={4}
          step={4}
          title="Parâmetros Linguísticos & Matriz CEFR"
        >
          <CEFRSection flow={flow} />
        </ContextShell>
      </TabsContent>
      {/* RITMO */}
      <TabsContent value="ritmo">
        <ContextShell
          description="Defina como estes novos blocos de frases influenciam o algoritmo de repetição espaçada SM-2."
          flow={flow}
          id={5}
          step={5}
          title="Ritmo Sináptico & Daily Flow"
        >
          <RitmoSection flow={flow} />
        </ContextShell>
      </TabsContent>
    </section>
  )
}
