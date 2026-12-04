import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { UserContextFlow } from '../hooks/use-user-context'

interface CustomAccentFormProps {
  accentFlow: UserContextFlow['accentFlow']
}

export default function CustomAccentForm({
  accentFlow,
}: CustomAccentFormProps) {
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
  } = accentFlow

  const canSubmit =
    customAccentName.trim() &&
    customAccentFlag.trim() &&
    customAccentDescription.trim()

  return (
    <section>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="space-y-1 sm:col-span-8">
          <Label
            className="text-description-primary text-[11px]"
            htmlFor="custom-accent-name"
          >
            Nome do Sotaque
          </Label>
          <Input
            id="custom-accent-name"
            onChange={handleCustomAccentChange}
            onKeyDown={handleKeyDownAccent}
            placeholder="Ex: Cockney, Australiano..."
            value={customAccentName}
          />
        </div>

        <div className="space-y-1 sm:col-span-2">
          <Label
            className="text-description-primary text-[11px]"
            htmlFor="custom-accent-flag"
          >
            Código
          </Label>
          <Input
            className="uppercase"
            id="custom-accent-flag"
            onChange={handleCustomAccentFlagChange}
            onKeyDown={handleKeyDownAccent}
            placeholder="Ex: GB"
            value={customAccentFlag}
          />
        </div>

        <div className="flex items-end sm:col-span-2">
          <Button
            className="h-10 w-full rounded-md text-white"
            disabled={!canSubmit || isCreatingAccent}
            onClick={addCustomAccent}
            type="button"
          >
            {isCreatingAccent ? (
              'Adicionando...'
            ) : (
              <>
                <Plus />
                <p>sotaque</p>
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-1">
        <Label
          className="text-description-primary text-[11px]"
          htmlFor="custom-accent-description"
        >
          Descrição
        </Label>
        <Textarea
          className="min-h-20"
          id="custom-accent-description"
          onChange={handleCustomAccentDescriptionChange}
          placeholder="Entonação, ritmo e contexto de uso deste sotaque..."
          value={customAccentDescription}
        />
      </div>
    </section>
  )
}
