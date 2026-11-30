'use client'

import { TabsContent } from '@/components/ui/tabs'
import ContextShell from './context-shell'
import LanguageContent from './idioma/language-content'
import type { UserContextFlow } from './use-user-context'

interface LeftColumnProps {
  flow: UserContextFlow
}

export default function LeftColumn({ flow }: LeftColumnProps) {
  return (
    <section>
      {/* IDIOMAS E NIVEL */}
      <TabsContent value="idioma-nivel">
        <ContextShell
          id={1}
          step={1}
          title={'Idioma Alvo & Diagnóstico de Nível'}
        >
          <LanguageContent />
        </ContextShell>
      </TabsContent>
      {/* CENÁRIO */}
      <TabsContent value="cenario">
        <ContextShell id={2} step={2} title="Cenário & Objetivo Comunicativo">
          Cenário
        </ContextShell>
      </TabsContent>
      {/* CEFR */}
      <TabsContent value="cefr">
        <ContextShell
          description="Defina a distância sináptica entre o patamar de partida e o objetivo funcional pretendido."
          id={3}
          step={3}
          title="Parâmetros Linguísticos & Matriz CEFR"
        >
          CEFR
        </ContextShell>
      </TabsContent>
      {/* RITMO */}
      <TabsContent value="ritmo">
        <ContextShell
          description="Defina como estes novos chunks influenciam o algoritmo de repetição espaçada SM-2."
          id={4}
          step={4}
          title="Ritmo Sináptico & Daily Flow"
        >
          Ritmo
        </ContextShell>
      </TabsContent>
    </section>
  )
}
