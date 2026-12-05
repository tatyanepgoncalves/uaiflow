'use client'

import { CheckCircle2, Pencil, RotateCcw } from 'lucide-react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import type { Objectives } from '@/types/objectives'
import AlertDeleteObjectives from './alert-delete-objectives'
import type { ObjectiveActions } from './list-objectives'

interface ObjectiveCardProps extends ObjectiveActions {
  objective: Objectives
}

export default function ObjectiveCard({
  objective,
  editingDescription,
  editingId,
  handleDelete,
  handleSaveEdit,
  handleStartEdit,
  handleToggleStatus,
  isDeleting,
  isUpdating,
  setEditingDescription,
  setEditingId,
}: ObjectiveCardProps) {
  const isEditing = editingId === objective.id
  const isResolved = objective.status === 'RESOLVED'

  function handleToggle() {
    handleToggleStatus(objective.id, objective.status)
  }

  function handleEdit() {
    handleStartEdit(objective)
  }

  function handleSave() {
    handleSaveEdit(objective.id)
  }

  function handleCancel() {
    setEditingId(null)
  }

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setEditingDescription(e.target.value)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <article className="bg-card space-y-2 rounded-xl p-4">
      <div className="flex items-center justify-between gap-2">
        <time
          className="text-text-tertiary text-xs"
          dateTime={objective.createdAt}
        >
          {new Date(objective.createdAt).toLocaleDateString('pt-BR')}
        </time>

        {isEditing ? null : (
          <div className="-mr-1 flex shrink-0 items-center gap-0.5">
            <Button
              aria-label={
                isResolved ? 'Reativar registro' : 'Marcar como resolvido'
              }
              disabled={isUpdating}
              onClick={handleToggle}
              size="icon-sm"
              variant="ghost"
            >
              {isResolved ? (
                <RotateCcw className="text-description-primary size-4" />
              ) : (
                <CheckCircle2 className="text-success size-4" />
              )}
            </Button>

            <Button
              aria-label="Editar descrição"
              className="text-description-primary hover:text-heading-primary"
              onClick={handleEdit}
              size="icon-sm"
              variant="ghost"
            >
              <Pencil className="size-4" />
            </Button>

            <AlertDeleteObjectives
              handleDelete={handleDelete}
              isDeleting={isDeleting}
              objective={objective}
            />
          </div>
        )}
      </div>

      <h4
        className={cn(
          'text-sm font-semibold wrap-break-word sm:text-base',
          isResolved ? 'text-text-tertiary' : 'text-heading-primary'
        )}
      >
        {objective.title}
      </h4>

      {isEditing ? (
        <div className="space-y-3">
          <Textarea
            aria-label="Descrição"
            className="bg-surface-container min-h-24 border-transparent text-sm"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            value={editingDescription}
          />
          <div className="flex justify-end gap-2">
            <Button onClick={handleCancel} size="sm" variant="ghost">
              Cancelar
            </Button>
            <Button
              className="text-primary-foreground bg-(image:--gradient-brand) hover:bg-(image:--gradient-brand-hover)"
              disabled={isUpdating || !editingDescription.trim()}
              onClick={handleSave}
              size="sm"
            >
              Salvar
            </Button>
          </div>
        </div>
      ) : (
        <p
          className={cn(
            'text-sm leading-relaxed wrap-break-word',
            isResolved
              ? 'text-text-tertiary line-through'
              : 'text-description-primary'
          )}
        >
          {objective.description}
        </p>
      )}
    </article>
  )
}
