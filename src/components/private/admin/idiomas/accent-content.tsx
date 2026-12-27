import { Mic } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import useLanguageAccent from '@/hooks/contexts/criar-contexto/use-language-accent'
import type { AccentOption } from '@/types/languages'
import Disclosure from '../../contextos/idioma/discloure'
import CustomAccentForm from './custom-accent-form'
import ListAccent from './list-accent'

interface AccentContentProps {
  // biome-ignore lint/suspicious/noExplicitAny: it's necessary
  languageFlow: any
  selectedLanguageId: string
}

export default function AccentContent({
  languageFlow,
  selectedLanguageId,
}: AccentContentProps) {
  const accentFlow = useLanguageAccent(selectedLanguageId)

  const accentOptions: AccentOption[] = accentFlow.availableAccents.map(
    (accent) => ({
      description: accent.description,
      label: accent.name,
      value: accent.name,
      flag: accent.flag,
    })
  )

  return (
    <section className="space-y-6 py-2 sm:py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-700 dark:bg-violet-500/15 dark:text-violet-300">
            <Mic aria-hidden="true" className="size-4" />
          </div>
          <div className="space-y-0.5">
            <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight">
              Sotaques / Dialetos
              {languageFlow.selectedLanguage ? (
                <span className="text-purple-700 dark:text-violet-300">
                  {' '}
                  • {languageFlow.selectedLanguage.name}
                </span>
              ) : null}
            </h2>
            <p className="text-muted-foreground text-xs">
              Variações disponíveis para os alunos na criação de contextos.
            </p>
          </div>
        </div>

        {languageFlow.selectedLanguage &&
        !accentFlow.isLoadingAccents &&
        !accentFlow.isErrorAccents ? (
          <span className="text-muted-foreground text-xs font-medium tabular-nums">
            {accentOptions.length}{' '}
            {accentOptions.length === 1 ? 'sotaque' : 'sotaques'}
          </span>
        ) : null}
      </div>

      {languageFlow.selectedLanguage ? (
        <>
          <div className="space-y-3">
            {accentFlow.isLoadingAccents ? (
              <div className="flex flex-wrap gap-2">
                {[0, 1, 2].map((item) => (
                  <div
                    className="bg-muted h-8 w-28 animate-pulse rounded-full"
                    key={item}
                  />
                ))}
              </div>
            ) : null}

            {accentFlow.isErrorAccents ? (
              <p className="text-destructive text-xs font-medium" role="alert">
                Não foi possível carregar os sotaques deste idioma.
              </p>
            ) : null}

            {!(accentFlow.isLoadingAccents || accentFlow.isErrorAccents) &&
              (accentOptions.length === 0 ? (
                <p className="text-muted-foreground py-4 text-xs">
                  Nenhum sotaque cadastrado para{' '}
                  {languageFlow.selectedLanguage.name} ainda.
                </p>
              ) : (
                <ListAccent
                  dialects={accentOptions}
                  key={languageFlow.selectedLanguage.code}
                  label="Sotaques cadastrados"
                />
              ))}
          </div>

          <Separator className="opacity-60" />

          <Disclosure
            title={`Adicionar novo sotaque em ${languageFlow.selectedLanguage.name}`}
          >
            <CustomAccentForm accentFlow={accentFlow} />
          </Disclosure>
        </>
      ) : (
        <p className="text-muted-foreground py-6 text-xs leading-relaxed sm:text-sm">
          Selecione um idioma na aba <strong>Idiomas</strong> para visualizar e
          cadastrar sotaques.
        </p>
      )}
    </section>
  )
}
