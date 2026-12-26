import { Label } from '@/components/ui/label'
import type { LanguageItem } from '@/services/languages-service'
import LanguageList from './language-list'

interface LanguageSectionProps {
  handleLanguageChange: (next: string | null) => void
  isErrorLanguage: boolean
  isLoadingLanguages: boolean
  languages: LanguageItem[]
  selectedLanguage: LanguageItem | undefined // Replace 'any' with the actual type
  selectedLanguageCode: string | null
}

export default function LanguageSection({
  isErrorLanguage,
  handleLanguageChange,
  isLoadingLanguages,
  languages,
  selectedLanguage,
  selectedLanguageCode,
}: LanguageSectionProps) {
  return (
    <div className="space-y-4">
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
          <LanguageList
            code={selectedLanguageCode || ''}
            label="Idioma"
            languages={languages}
            name="language"
            onChange={handleLanguageChange}
            value={selectedLanguageCode || ''}
          />
        )}

        {isErrorLanguage ? (
          <p className="text-destructive text-xs font-medium" role="alert">
            Não foi possível carregar os idiomas. Tente novamente.
          </p>
        ) : (
          <p className="text-muted-foreground text-xs leading-relaxed">
            Escolha o idioma que você quer praticar.
          </p>
        )}
      </div>
    </div>
  )
}
