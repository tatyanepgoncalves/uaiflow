import { cn } from 'cn'
import { useId } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'

interface CustomLanguageFormProps {
  languageFlow: UserContextFlow['languageFlow']
}

export default function CustomLanguageForm({
  languageFlow,
}: CustomLanguageFormProps) {
  const id = useId()
  const {
    addCustomLanguage,
    customLanguageCode,
    customLanguageName,
    handleCustomCodeChange,
    handleCustomNameChange,
    handleKeyDownLanguage,
    isCreatingLanguage,
    setCustomLanguageCode,
    setCustomLanguageName,
  } = languageFlow

  const cleanForm = () => {
    setCustomLanguageName('')
    setCustomLanguageCode('')
  }

  const canClean = Boolean(
    customLanguageName.length > 0 || customLanguageCode.length > 0
  )

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
      <div className="space-y-1.5 sm:col-span-6 lg:col-span-7">
        <Label
          className="text-muted-foreground text-xs font-semibold"
          htmlFor={`${id}-custom-language-name`}
        >
          Nome do Idioma <span className="text-destructive">*</span>
        </Label>
        <Input
          className="bg-background/80 border-border/80 h-10 rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
          id={`${id}-custom-language-name`}
          onChange={handleCustomNameChange}
          onKeyDown={handleKeyDownLanguage}
          placeholder="Ex: Italiano, Sueco..."
          value={customLanguageName}
        />
      </div>

      <div className="space-y-1.5 sm:col-span-2">
        <Label
          className="text-muted-foreground text-xs font-semibold"
          htmlFor={`${id}-custom-language-code`}
        >
          Sigla / Código <span className="text-destructive">*</span>
        </Label>
        <Input
          className="bg-background/80 border-border/80 h-10 rounded-xl font-mono text-xs uppercase focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
          id={`${id}-custom-language-code`}
          maxLength={4}
          onChange={handleCustomCodeChange}
          onKeyDown={handleKeyDownLanguage}
          placeholder="Ex: IT"
          value={customLanguageCode}
        />
      </div>

      <div
        className={cn(
          'flex flex-col items-end gap-3 sm:col-span-3 sm:flex-row',
          canClean ? 'lg:col-span-2' : 'lg:col-span-3'
        )}
      >
        {canClean && (
          <Button
            className="h-10 w-full cursor-pointer rounded-xl text-xs sm:w-auto sm:text-sm"
            nativeButton={true}
            onClick={cleanForm}
            type="button"
            variant="ghost"
          >
            Limpar
          </Button>
        )}
        <Button
          className="h-10 w-full cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-violet-600 text-xs font-semibold text-white shadow-2xs transition hover:from-purple-700 hover:to-violet-700 disabled:opacity-50 sm:text-sm"
          disabled={!customLanguageName.trim() || isCreatingLanguage}
          nativeButton={true}
          onClick={addCustomLanguage}
          type="button"
        >
          {isCreatingLanguage ? 'Adicionando...' : 'Adicionar'}
        </Button>
      </div>
    </div>
  )
}
