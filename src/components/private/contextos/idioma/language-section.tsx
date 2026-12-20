import { Globe } from 'lucide-react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { UserContextFlow } from '@/hooks/contexts/criar-contexto/use-user-context'
import type { LanguageItem } from '@/services/languages-service'
import CustomLanguageForm from './custom-language-form'
import Disclosure from './discloure'

interface LanguageSectionProps {
  flow: UserContextFlow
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
  flow,
}: LanguageSectionProps) {
  const { languageFlow } = flow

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
  )
}
