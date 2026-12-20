'use client'
import { Mic } from 'lucide-react'
import type { UserContextFlow } from '@/hooks/contexts/criar-contexto/use-user-context'
import type { LanguageItem } from '@/services/languages-service'
import type { AccentOption } from '@/types/languages'
import CustomAccentForm from './custom-accent-form'
import DialectList from './dialect-list'
import Disclosure from './discloure'

interface AccentSectionProps {
  accentOptions: AccentOption[]
  flow: UserContextFlow
  selectedLanguage: LanguageItem | undefined
}

export default function AccentSection({
  flow,
  selectedLanguage,
  accentOptions,
}: AccentSectionProps) {
  const { accentFlow } = flow

  return (
    <div className="w-full max-w-full space-y-5">
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
          <Mic aria-hidden="true" className="size-4" />
        </div>
        <h3 className="font-heading text-card-foreground text-sm font-bold tracking-tight sm:text-base">
          Sotaque / Dialeto
          {selectedLanguage ? (
            <span className="text-purple-700 dark:text-violet-300">
              {' '}
              • {selectedLanguage.name}
            </span>
          ) : null}
        </h3>
      </div>

      {selectedLanguage ? null : (
        <p className="text-muted-foreground border-border/80 rounded-2xl border border-dashed p-4 text-xs leading-relaxed sm:text-sm dark:border-zinc-800">
          Escolha um idioma ao lado para ver os sotaques disponíveis.
        </p>
      )}

      {selectedLanguage && accentFlow.isLoadingAccents ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div className="bg-muted h-22 animate-pulse rounded-2xl" key={i} />
          ))}
        </div>
      ) : null}

      {selectedLanguage && accentFlow.isErrorAccents ? (
        <p
          className="text-destructive text-xs font-medium sm:text-sm"
          role="alert"
        >
          Não foi possível carregar os sotaques deste idioma.
        </p>
      ) : null}

      {selectedLanguage &&
        !accentFlow.isLoadingAccents &&
        !accentFlow.isErrorAccents &&
        (accentOptions.length === 0 ? (
          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Nenhum sotaque cadastrado para este idioma. Adicione um
            personalizado acima.
          </p>
        ) : (
          <DialectList
            dialects={accentOptions}
            key={selectedLanguage.code}
            onChange={accentFlow.setSelectedAccent}
            value={accentFlow.selectedAccent}
          />
        ))}

      {selectedLanguage ? (
        <Disclosure
          title={`Adicionar novo sotaque em ${selectedLanguage.name}`}
        >
          <CustomAccentForm accentFlow={accentFlow} />
        </Disclosure>
      ) : null}
    </div>
  )
}
