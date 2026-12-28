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
      {/* PASSO 1: Qual idioma você quer praticar e qual seu nível hoje? */}
      <TabsContent value="idioma-nivel">
        <ContextShell
          description="Escolha o idioma, o sotaque de referência e onde você está hoje."
          flow={flow}
          id={1}
          step={1}
          title="Qual idioma você quer praticar e qual seu nível hoje?"
        >
          <div className="space-y-8">
            <LanguageContent flow={flow} />
            <CEFRSection flow={flow} mode="current" />
          </div>
        </ContextShell>
      </TabsContent>

      {/* PASSO 2: O que você quer alcançar? */}
      <TabsContent value="objetivo">
        <ContextShell
          description="Use um modelo rápido ou descreva com suas palavras o que quer destravar."
          flow={flow}
          id={2}
          step={2}
          title="O que você quer alcançar?"
        >
          <div className="space-y-8">
            <DefinicaoContent flow={flow} />
            <CEFRSection flow={flow} mode="target" />
          </div>
        </ContextShell>
      </TabsContent>

      {/* PASSO 3: O que você gosta de consumir? */}
      <TabsContent value="interesses">
        <ContextShell
          description="Usaremos seus interesses para gerar seu 1º treino automaticamente."
          flow={flow}
          id={3}
          step={3}
          title="O que você gosta de consumir?"
        >
          <div className="space-y-8">
            <InteressesContent flow={flow} />
            <RitmoSection flow={flow} />
          </div>
        </ContextShell>
      </TabsContent>
    </section>
  )
}
