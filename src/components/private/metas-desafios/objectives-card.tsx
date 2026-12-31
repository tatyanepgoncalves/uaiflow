'use client'

import { CheckCircle2, Pencil, RotateCcw } from 'lucide-react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
  setEditingTitle,
  editingTitle,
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

  const handleChangeTitle = (e: ChangeEvent<HTMLInputElement>) => {
    setEditingTitle(e.target.value)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <article
      className={cn(
        'border-border/80 bg-card space-y-2.5 rounded-2xl border p-4 shadow-2xs transition-colors dark:border-zinc-800/90',
        isResolved && 'opacity-75'
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <time
          className="text-muted-foreground text-xs tabular-nums"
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
              className="cursor-pointer rounded-lg hover:bg-purple-500/10"
              disabled={isUpdating}
              nativeButton={false}
              onClick={handleToggle}
              size="icon-sm"
              variant="ghost"
            >
              {isResolved ? (
                <RotateCcw
                  aria-hidden="true"
                  className="text-muted-foreground size-4"
                />
              ) : (
                <CheckCircle2
                  aria-hidden="true"
                  className="size-4 text-emerald-600 dark:text-emerald-400"
                />
              )}
            </Button>

            <Button
              aria-label="Editar descrição"
              className="text-muted-foreground hover:text-foreground cursor-pointer rounded-lg hover:bg-purple-500/10"
              nativeButton={false}
              onClick={handleEdit}
              size="icon-sm"
              variant="ghost"
            >
              <Pencil aria-hidden="true" className="size-4" />
            </Button>

            <AlertDeleteObjectives
              handleDelete={handleDelete}
              isDeleting={isDeleting}
              objective={objective}
            />
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <Input
            aria-label="Título"
            disabled={isUpdating}
            onChange={handleChangeTitle}
            placeholder="Título da meta ou dificuldade"
            value={editingTitle}
          />
          <Textarea
            aria-label="Descrição"
            className="bg-background/80 border-border/80 min-h-24 rounded-xl text-xs leading-relaxed focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            value={editingDescription}
          />
          <div className="flex justify-end gap-2">
            <Button
              className="cursor-pointer rounded-xl text-xs font-semibold sm:text-sm"
              nativeButton={false}
              onClick={handleCancel}
              size="sm"
              variant="ghost"
            >
              Cancelar
            </Button>
            <Button
              className="cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-violet-600 text-xs font-semibold text-white shadow-2xs hover:from-purple-700 hover:to-violet-700 sm:text-sm"
              disabled={isUpdating || !editingDescription.trim()}
              nativeButton={false}
              onClick={handleSave}
              size="sm"
            >
              Salvar
            </Button>
          </div>
        </div>
      ) : (
        <>
          <h4
            className={cn(
              'text-sm font-bold wrap-break-word sm:text-base',
              isResolved ? 'text-muted-foreground' : 'text-card-foreground'
            )}
          >
            {objective.title}
          </h4>
          <p
            className={cn(
              'text-xs leading-relaxed wrap-break-word sm:text-sm',
              isResolved
                ? 'text-muted-foreground line-through'
                : 'text-muted-foreground'
            )}
          >
            {objective.description}
          </p>
        </>
      )}
    </article>
  )
}
