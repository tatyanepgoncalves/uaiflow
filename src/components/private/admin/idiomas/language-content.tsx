import { Globe } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Separator } from '@/components/ui/separator'
import type { LanguageItem } from '@/services/languages-service'
import Disclosure from '../../contextos/idioma/discloure'
import LanguageList from '../../contextos/idioma/language-list'
import CustomLanguageForm from './custom-language-form'

interface LanguageContentProps {
  handleLanguageChange: (nextCode: string) => void
  languageFlow: ComponentProps<typeof CustomLanguageForm>['languageFlow']
  languages: LanguageItem[]
  selectedLanguageCode: string
  setSelectedAccent: (accent: string) => void
  setSelectedLanguageCode: (code: string) => void
}

export default function LanguageContent({
  handleLanguageChange,
  languageFlow,
  languages,
  setSelectedAccent,
  selectedLanguageCode,
  setSelectedLanguageCode,
}: LanguageContentProps) {
  const count = languageFlow.languages?.length ?? 0

  const handleLanguageDeleted = (deletedSlug: string) => {
    const deletedLang = languages.find((lang) => lang.slug === deletedSlug)
    if (deletedLang && deletedLang.code === selectedLanguageCode) {
      setSelectedLanguageCode('')
      setSelectedAccent('')
    }
  }

  return (
    <section className="space-y-6 py-2 sm:py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-700 dark:bg-violet-500/15 dark:text-violet-300">
            <Globe aria-hidden="true" className="size-4" />
          </div>
          <div className="space-y-0.5">
            <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight">
              Idiomas cadastrados
            </h2>
            <p className="text-muted-foreground text-xs">
              Selecione um idioma para gerenciar os sotaques na próxima aba.
            </p>
          </div>
        </div>

        {languageFlow.isLoadingLanguages ||
        languageFlow.isErrorLanguage ? null : (
          <span className="text-muted-foreground text-xs font-medium tabular-nums">
            {count} {count === 1 ? 'idioma' : 'idiomas'}
          </span>
        )}
      </div>

      <div className="space-y-3">
        {languageFlow.isLoadingLanguages ? (
          <div className="flex flex-wrap gap-2">
            {[0, 1, 2, 3].map((item) => (
              <div
                className="bg-muted h-8 w-24 animate-pulse rounded-full"
                key={item}
              />
            ))}
          </div>
        ) : null}

        {languageFlow.isErrorLanguage ? (
          <p className="text-destructive text-xs font-medium" role="alert">
            Não foi possível carregar os idiomas.
          </p>
        ) : null}

        {!(languageFlow.isLoadingLanguages || languageFlow.isErrorLanguage) &&
          (count === 0 ? (
            <p className="text-muted-foreground py-4 text-xs">
              Nenhum idioma cadastrado ainda.
            </p>
          ) : (
            <LanguageList
              code={languageFlow.selectedLanguageCode}
              label="Idiomas cadastrados"
              languages={languageFlow.languages}
              name="admin-language"
              onChange={handleLanguageChange}
              onDeleted={handleLanguageDeleted}
              value={languageFlow.selectedLanguageCode}
            />
          ))}
      </div>

      <Separator className="opacity-60" />

      <div className="space-y-2">
        <Disclosure title="Adicionar novo idioma">
          <CustomLanguageForm languageFlow={languageFlow} />
        </Disclosure>
      </div>
    </section>
  )
}
