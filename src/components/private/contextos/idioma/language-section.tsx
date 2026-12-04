import { Globe } from 'lucide-react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { AccentOption } from '@/types/languages'
import type { UserContextFlow } from '../hooks/use-user-context'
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

  // O hook guarda o sotaque selecionado pelo NOME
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
    // Sotaque de outro idioma não vale mais
    accentFlow.setSelectedAccent('')
  }

  return (
    <section className="grid gap-10 md:grid-cols-12">
      {/* Idioma */}
      <div
        className="space-y-6 md:col-span-7"
        // className="border-border dark:shadow-primary-950/40 dark:border-outline-variant/40  rounded-xl border p-6 md:p-8"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="language">Idioma Principal / Idioma Alvo</Label>
            {selectedLanguage ? (
              <span className="text-primary-700 dark:text-secondary-300 text-xs font-semibold tracking-wide uppercase">
                Definido
              </span>
            ) : null}
          </div>

          {isLoadingLanguages ? (
            <div className="bg-surface-container-high h-10 w-full animate-pulse rounded-md" />
          ) : (
            <Select
              disabled={isErrorLanguage || languages.length === 0}
              onValueChange={handleLanguageChange}
              value={selectedLanguageCode}
            >
              <SelectTrigger
                className="bg-muted w-full max-w-6xl"
                id="language"
              >
                <Globe className="text-primary-700 dark:text-secondary-400 size-4" />
                <SelectValue placeholder="Selecione um idioma">
                  {selectedLanguage?.name}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code || lang.id} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {isErrorLanguage ? (
            <small className="text-destructive" role="alert">
              Não foi possível carregar os idiomas. Tente novamente.
            </small>
          ) : (
            <small className="text-description-primary">
              Escolha um idioma existente ou cadastre um novo abaixo.
            </small>
          )}
        </div>

        <Disclosure title="Adicionar novo idioma personalizado">
          <CustomLanguageForm languageFlow={languageFlow} />
        </Disclosure>
      </div>

      {/* <div className="md:col-span-1" /> */}

      {/* Sotaques do idioma selecionado */}
      <div
        className="space-y-6 md:col-span-5"
        // className="border-border dark:shadow-primary-950/40 dark:border-outline-variant/40 space-y-6 rounded-xl border p-6 md:p-8"
      >
        <h3 className="text-heading-primary font-semibold">
          Sotaque / Dialeto
          {selectedLanguage ? (
            <span className="text-primary-700 dark:text-secondary-300">
              {' '}
              - {selectedLanguage.name}
            </span>
          ) : null}
        </h3>

        {selectedLanguage ? null : (
          <p className="text-description-primary border-border dark:border-outline-variant/40 rounded-xl border border-dashed p-4 text-sm">
            Escolha um idioma acima para ver os sotaques disponíveis.
          </p>
        )}

        {Boolean(selectedLanguage) && accentFlow.isLoadingAccents && (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div
                className="bg-surface-container-high h-20 animate-pulse rounded-xl"
                key={i}
              />
            ))}
          </div>
        )}

        {Boolean(selectedLanguage) && accentFlow.isErrorAccents && (
          <p className="text-destructive text-sm" role="alert">
            Não foi possível carregar os sotaques deste idioma.
          </p>
        )}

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
            <p className="text-description-primary text-sm">
              Nenhum sotaque cadastrado para este idioma. Adicione um
              personalizado abaixo.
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
