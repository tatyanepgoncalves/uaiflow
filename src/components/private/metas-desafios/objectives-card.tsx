'use client'

import { Objectives } from "@/types/objectives"
import { ObjectiveActions } from "./list-objectives"
import { useCallback } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Pencil, RotateCcw, Save, X } from "lucide-react"
import AlertDeleteObjectives from "./alert-delete-objectives"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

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

  const handleCancelEdit = useCallback(() => setEditingId(null), [setEditingId])

  return (
    <article className="flex flex-col gap-2 rounded-2xl border border-input p-4 shadow-xs w-full h-40 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <time
          className="font-mono text-muted-foreground text-xs"
          dateTime={objective.createdAt}
        >
          {new Date(objective.createdAt).toLocaleDateString('pt-BR')}
        </time>

        {isEditing ? null : (
          <div className="flex shrink-0 items-center gap-1">
            <Button
              aria-label={isResolved ? 'Reativar registro' : 'Marcar como resolvido'}
              disabled={isUpdating}
              onClick={() => handleToggleStatus(objective.id, objective.status)}
              size="icon-sm"
              variant="ghost"
            >
              {isResolved ? (
                <RotateCcw className="size-3.5" />
              ) : (
                <CheckCircle2 className="size-3.5 text-success" />
              )}
            </Button>
            <Button
              aria-label="Editar descrição"
              className="text-muted-foreground hover:text-heading-primary"
              onClick={() => handleStartEdit(objective)}
              size="icon-sm"
              variant="ghost"
            >
              <Pencil className="size-3.5" />
            </Button>
            
            <AlertDeleteObjectives isDeleting={isDeleting} handleDelete={handleDelete} objective={objective} />
          </div>
        )}
      </div>

      <h4 className="wrap-break-word font-semibold text-description text-sm sm:text-base">
        {objective.title}
      </h4>

      {isEditing ? (
        <>
          <Textarea
            className="min-h-20"
            onChange={(e) => setEditingDescription(e.target.value)}
            value={editingDescription}
          />
          <div className="flex justify-end gap-1">
            <Button
              aria-label="Salvar alterações"
              disabled={isUpdating}
              onClick={() => handleSaveEdit(objective.id)}
              size="icon-sm"
              variant="ghost"
            >
              <Save className="size-4 text-primary" />
            </Button>
            <Button
              aria-label="Cancelar edição"
              onClick={handleCancelEdit}
              size="icon-sm"
              variant="ghost"
            >
              <X className="size-4 text-muted-foreground" />
            </Button>
          </div>
        </>
      ) : (
        <p
          className={cn(
            'wrap-break-word line-clamp-3 overflow-hidden text-xs',
            isResolved
              ? 'text-muted-foreground line-through'
              : 'text-description'
          )}
          title={objective.description}
        >
          {objective.description}
        </p>
      )}
    </article>
  )
}