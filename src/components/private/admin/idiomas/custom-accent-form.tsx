import { useId } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'

interface CustomAccentFormProps {
  accentFlow: UserContextFlow['accentFlow']
}

export default function CustomAccentForm({
  accentFlow,
}: CustomAccentFormProps) {
  const id = useId()
  const {
    addCustomAccent,
    customAccentDescription,
    customAccentFlag,
    customAccentName,
    handleCustomAccentChange,
    handleCustomAccentDescriptionChange,
    handleCustomAccentFlagChange,
    handleKeyDownAccent,
    isCreatingAccent,
    setCustomAccentDescription,
    setCustomAccentName,
    setCustomAccentFlag,
  } = accentFlow

  const canSubmit = Boolean(
    customAccentName.trim() &&
      customAccentFlag.trim() &&
      customAccentDescription.trim()
  )

  const handleClean = () => {
    setCustomAccentName('')
    setCustomAccentDescription('')
    setCustomAccentFlag('')
  }

  const canClean = Boolean(
    customAccentName.length > 0 ||
      customAccentFlag.length > 0 ||
      customAccentDescription.length > 0
  )

  return (
    <div className="w-full space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="space-y-1.5 sm:col-span-9">
          <Label
            className="text-muted-foreground text-xs font-semibold"
            htmlFor={`${id}-custom-accent-name`}
          >
            Nome do Sotaque <span className="text-destructive">*</span>
          </Label>
          <Input
            className="bg-background/80 border-border/80 h-10 rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
            id={`${id}-custom-accent-name`}
            onChange={handleCustomAccentChange}
            onKeyDown={handleKeyDownAccent}
            placeholder="Ex: Cockney, Australiano..."
            value={customAccentName}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-3">
          <Label
            className="text-muted-foreground text-xs font-semibold"
            htmlFor={`${id}-custom-accent-flag`}
          >
            Código <span className="text-destructive">*</span>
          </Label>
          <Input
            className="bg-background/80 border-border/80 h-10 rounded-xl font-mono text-xs uppercase focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
            id={`${id}-custom-accent-flag`}
            onChange={handleCustomAccentFlagChange}
            onKeyDown={handleKeyDownAccent}
            placeholder="GB"
            value={customAccentFlag}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          className="text-muted-foreground text-xs font-semibold"
          htmlFor={`${id}-custom-accent-description`}
        >
          Descrição do Sotaque <span className="text-destructive">*</span>
        </Label>
        <Textarea
          className="bg-background/80 border-border/80 min-h-20 resize-none rounded-xl text-xs leading-relaxed focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
          id={`${id}-custom-accent-description`}
          onChange={handleCustomAccentDescriptionChange}
          placeholder="Descrição do sotaque..."
          value={customAccentDescription}
        />
      </div>

      <div className="max-sm:space-y-2 sm:flex sm:items-center sm:justify-end sm:gap-2">
        {canClean && (
          <Button
            className="h-10 w-full cursor-pointer text-xs disabled:opacity-50 sm:w-auto sm:gap-2 sm:text-sm"
            nativeButton={true}
            onClick={handleClean}
            type="button"
            variant="ghost"
          >
            Limpar
          </Button>
        )}

        <Button
          className="h-10 w-full cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-violet-600 text-xs font-semibold text-white shadow-2xs transition hover:from-purple-700 hover:to-violet-700 disabled:opacity-50 sm:w-auto sm:text-sm"
          disabled={!canSubmit || isCreatingAccent}
          nativeButton={true}
          onClick={addCustomAccent}
          type="button"
        >
          {isCreatingAccent ? 'Adicionando...' : 'Adicionar'}
        </Button>
      </div>
    </div>
  )
}
