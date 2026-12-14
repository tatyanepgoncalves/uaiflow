import { Globe, Mic } from 'lucide-react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { AccentOption } from '@/types/languages'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'
import CustomAccentForm from './custom-accent-form'
import CustomLanguageForm from './custom-language-form'
import DialectList from './dialect-list'
import Disclosure from './discloure'

interface LanguageSectionProps {
  flow: UserContextFlow
}

export default function LanguageSection({ flow }: LanguageSectionProps) {
  const { accentFlow, languageFlow } = flow

  const {
    isErrorLanguage,
    isLoadingLanguages,
    languages,
    selectedLanguage,
    selectedLanguageCode,
    setSelectedLanguageCode,
  } = languageFlow

  const accentOptions: AccentOption[] = accentFlow.availableAccents.map(
    (accent) => ({
      value: accent.name,
      label: accent.name,
      description: accent.description,
    })
  )

  function handleLanguageChange(next: string | null) {
    if (!next || next === selectedLanguageCode) {
      return
    }
    setSelectedLanguageCode(next)
    accentFlow.setSelectedAccent('')
  }

  return (
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:gap-8">
      <div className="border-border/80 bg-muted/25 space-y-5 rounded-2xl border p-4 sm:p-5 xl:col-span-5 dark:border-zinc-800/80 dark:bg-zinc-900/35">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Label
              className="text-card-foreground text-xs font-semibold sm:text-sm"
              htmlFor="language"
            >
              Idioma Principal / Idioma Alvo
            </Label>
            {selectedLanguage ? (
              <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
                Definido
              </span>
            ) : null}
          </div>

          {isLoadingLanguages ? (
            <div className="bg-muted h-11 w-full animate-pulse rounded-xl" />
          ) : (
            <Select
              disabled={isErrorLanguage || languages.length === 0}
              onValueChange={handleLanguageChange}
              value={selectedLanguageCode}
            >
              <SelectTrigger
                className="bg-background/80 border-border/80 h-11! w-full rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
                id="language"
              >
                <Globe
                  aria-hidden="true"
                  className="size-4 shrink-0 text-purple-600 dark:text-violet-400"
                />
                <SelectValue placeholder="Selecione um idioma">
                  {selectedLanguage?.name}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="border-border/90 bg-card rounded-xl">
                {languages.map((lang) => (
                  <SelectItem key={lang.code || lang.id} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {isErrorLanguage ? (
            <p className="text-destructive text-xs font-medium" role="alert">
              Não foi possível carregar os idiomas. Tente novamente.
            </p>
          ) : (
            <p className="text-muted-foreground text-xs leading-relaxed">
              Escolha um idioma existente ou cadastre um novo abaixo.
            </p>
          )}
        </div>

        <Disclosure title="Adicionar novo idioma personalizado">
          <CustomLanguageForm languageFlow={languageFlow} />
        </Disclosure>
      </div>

      <div className="border-border/80 bg-muted/25 space-y-5 rounded-2xl border p-4 sm:p-5 xl:col-span-7 dark:border-zinc-800/80 dark:bg-zinc-900/35">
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
              <div
                className="bg-muted h-22 animate-pulse rounded-2xl"
                key={i}
              />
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

        {selectedLanguage ? (
          <Disclosure
            title={`Adicionar novo sotaque em ${selectedLanguage.name}`}
          >
            <CustomAccentForm accentFlow={accentFlow} />
          </Disclosure>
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
      </div>
    </section>
  )
}
