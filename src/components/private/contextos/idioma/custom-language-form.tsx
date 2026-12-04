import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { UserContextFlow } from '../use-user-context'

interface CustomLanguageFormProps {
  languageFlow: UserContextFlow['languageFlow']
}

export default function CustomLanguageForm({
  languageFlow,
}: CustomLanguageFormProps) {
  const {
    addCustomLanguage,
    customLanguageCode,
    customLanguageName,
    handleCustomCodeChange,
    handleCustomNameChange,
    handleKeyDownLanguage,
    isCreatingLanguage,
  } = languageFlow

  return (
    <section className="border-border dark:border-outline-variant/40 space-y-3 rounded-md border-t border-dashed py-4">
      <div className="flex items-center gap-2">
        <Plus className="text-primary-700 dark:text-secondary-400 size-4" />
        <span className="text-heading-primary text-xs font-bold">
          Adicionar Novo Idioma Personalizado
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="space-y-1 sm:col-span-7">
          <Label
            className="text-description-primary text-[11px]"
            htmlFor="custom-language-name"
          >
            Nome do Idioma
          </Label>
          <Input
            id="custom-language-name"
            onChange={handleCustomNameChange}
            onKeyDown={handleKeyDownLanguage}
            placeholder="Ex: Italiano, Sueco..."
            value={customLanguageName}
          />
        </div>

        <div className="space-y-1 sm:col-span-3">
          <Label
            className="text-description-primary text-[11px]"
            htmlFor="custom-language-code"
          >
            Sigla / Código
          </Label>
          <Input
            className="uppercase"
            id="custom-language-code"
            maxLength={4}
            onChange={handleCustomCodeChange}
            onKeyDown={handleKeyDownLanguage}
            placeholder="Ex: IT"
            value={customLanguageCode}
          />
        </div>

        <div className="flex items-end sm:col-span-2">
          <Button
            className="h-10 w-full rounded-md text-white"
            disabled={!customLanguageName.trim() || isCreatingLanguage}
            onClick={addCustomLanguage}
            type="button"
          >
            {isCreatingLanguage ? 'Adicionando...' : 'Adicionar'}
          </Button>
        </div>
      </div>
    </section>
  )
}
