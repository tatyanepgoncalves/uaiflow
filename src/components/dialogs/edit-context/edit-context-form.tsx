'use client'

import { X } from 'lucide-react'
import id from 'zod/v4/locales/id.cjs'
import Disclosure from '@/components/private/contextos/idioma/discloure'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import useEditContextForm, {
  MAX_GOAL,
  MIN_GOAL,
} from '@/hooks/dialogs/use-edit-context-form'
import type { UpdateUserContextBodyData } from '@/schemas/user-contexto/update-user-context'
import type { UserContext } from '@/types/user-context'
import LevelField from './level-field'

const fieldClass =
  'bg-surface-container border-transparent text-sm focus-visible:ring-2'

interface EditContextFormProps {
  context: UserContext
  isUpdating: boolean
  onCancel: () => void
  onSubmit: (body: UpdateUserContextBodyData) => Promise<unknown>
}

export default function EditContextForm({
  context,
  isUpdating,
  onCancel,
  onSubmit,
}: EditContextFormProps) {
  const editContextForm = useEditContextForm({ context, onSubmit, onCancel })

  return (
    <form className="space-y-5" onSubmit={editContextForm.handleSubmit}>
      <div className="space-y-1.5">
        <Label
          className="text-heading-primary text-sm font-medium"
          htmlFor={`${editContextForm.id}-title`}
        >
          Título
        </Label>
        <Input
          className={fieldClass}
          id={`${editContextForm.id}-title`}
          onChange={editContextForm.handleTitleChange}
          required
          value={editContextForm.title}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          className="text-heading-primary text-sm font-medium"
          htmlFor={`${editContextForm.id}-description`}
        >
          Descrição
        </Label>
        <Textarea
          className={`${fieldClass} min-h-24`}
          id={`${editContextForm.id}-description`}
          onChange={editContextForm.handleDescriptionChange}
          value={editContextForm.description}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-12">
        <LevelField
          classname="sm:col-span-4"
          id={`${editContextForm.id}-current`}
          label="Nível atual"
          onChange={editContextForm.setCurrentLevel}
          value={editContextForm.currentLevel}
        />
        <LevelField
          classname="sm:col-span-4"
          id={`${editContextForm.id}-goal`}
          label="Objetivo"
          onChange={editContextForm.setGoalLevel}
          value={editContextForm.goalLevel}
        />

        <div className="w-full space-y-1.5 sm:col-span-4">
          <Label
            className="text-heading-primary text-sm font-medium"
            htmlFor={`${editContextForm.id}-daily`}
          >
            Meta diária
          </Label>
          <Input
            aria-invalid={editContextForm.isGoalValid ? undefined : true}
            className={fieldClass}
            id={`${editContextForm.id}-daily`}
            inputMode="numeric"
            max={MAX_GOAL}
            min={MIN_GOAL}
            onChange={editContextForm.handleDailyGoalChange}
            type="number"
            value={editContextForm.dailyGoal}
          />
        </div>
      </div>

      {editContextForm.isGoalValid ? null : (
        <p className="text-destructive text-sm" role="alert">
          A meta diária deve ser um número inteiro entre {MIN_GOAL} e {MAX_GOAL}
          .
        </p>
      )}
      {editContextForm.isGoalBelowCurrent ? (
        <p className="text-warning-foreground dark:text-warning text-sm">
          O objetivo está abaixo do nível atual. Confira se é isso mesmo.
        </p>
      ) : null}

      <div className="space-y-2">
        <Label
          className="text-heading-primary text-sm font-medium"
          htmlFor={`${editContextForm.id}-interest`}
        >
          Interesses
        </Label>

        <Disclosure title="Interesses">
          {editContextForm.interests.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5">
              {editContextForm.interests.map((interest) => (
                <li
                  className="bg-surface-container text-description-primary flex items-center gap-1 rounded-full py-1 pr-1 pl-3 text-xs"
                  key={interest}
                >
                  {interest}
                  <button
                    aria-label={`Remover ${interest}`}
                    className="hover:bg-surface-container-high focus-visible:ring-ring flex size-5 items-center justify-center rounded-full outline-none focus-visible:ring-2"
                    onClick={editContextForm.handleRemoveInterest}
                    type="button"
                    value={interest}
                  >
                    <X aria-hidden="true" className="size-3" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </Disclosure>

        <div className="flex gap-2">
          <Input
            className={fieldClass}
            id={`${id}-interest`}
            onChange={editContextForm.handleNewInterestChange}
            onKeyDown={editContextForm.handleInterestKeyDown}
            placeholder="Digite e pressione Enter"
            value={editContextForm.newInterest}
          />
          <Button
            className="h-10 rounded-full"
            disabled={!editContextForm.newInterest.trim()}
            nativeButton={false}
            onClick={editContextForm.addInterest}
            type="button"
            variant="ghost"
          >
            Adicionar
          </Button>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          className="h-11 rounded-full px-6"
          onClick={onCancel}
          type="button"
          variant="ghost"
        >
          Cancelar
        </Button>
        <Button
          className="h-11 rounded-full bg-(image:--gradient-brand) px-6 text-white hover:bg-(image:--gradient-brand-hover) disabled:opacity-50"
          disabled={!editContextForm.canSubmit || isUpdating}
          type="submit"
        >
          {isUpdating ? 'Salvando...' : 'Salvar alterações'}
        </Button>
      </div>
    </form>
  )
}
