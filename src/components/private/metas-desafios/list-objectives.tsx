import {
  AlertCircle,
  CheckCircle2,
  Pencil,
  RotateCcw,
  Save,
  Target,
  Trash2,
  X,
} from 'lucide-react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import type { Objectives } from '@/types/objectives'

interface ListObjectivesProps {
  editingDescription: string
  editingId: string | null
  handleDelete: (id: string) => void
  handleSaveEdit: (id: string) => void
  handleStartEdit: (obj: Objectives) => void
  handleToggleStatus: (id: string, status: string) => void
  isDeleting: boolean
  isUpdating: boolean
  objectives: Objectives[]
  setEditingDescription: (description: string) => void
  setEditingId: (id: string | null) => void
}

export default function ListObjectives({
  setEditingId,
  setEditingDescription,
  editingDescription,
  objectives,
  handleSaveEdit,
  editingId,
  isUpdating,
  isDeleting,
  handleToggleStatus,
  handleStartEdit,
  handleDelete,
}: ListObjectivesProps) {
  const handleCancelEdit = useCallback(() => setEditingId(null), [setEditingId])

  return (
    <div className="grid gap-4">
      {objectives.map((obj: any) => {
        const isEditing = editingId === obj.id
        const isResolved = obj.status === 'RESOLVED'

        return (
          <div
            className="flex items-start justify-between gap-4 rounded-3xl border border-input p-6 shadow-xs transition-all hover:shadow-md"
            key={obj.id}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={cn(
                  'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl',
                  {
                    'bg-destructive/10 text-destructive':
                      obj.type === 'DIFFICULTY',
                    'bg-primary/10 text-primary': obj.type === 'GOAL',
                  }
                )}
              >
                {obj.type === 'GOAL' ? (
                  <Target className="size-5" />
                ) : (
                  <AlertCircle className="size-5" />
                )}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 font-bold text-[10px] uppercase tracking-wider',
                      {
                        'bg-destructive/10 text-destructive':
                          obj.type === 'DIFFICULTY',
                        'bg-primary/10 text-primary': obj.type === 'GOAL',
                      }
                    )}
                  >
                    {obj.type === 'GOAL' ? 'Meta' : 'Dificuldade'}
                  </span>
                  <span className="font-mono text-muted-foreground text-xs">
                    {new Date(obj.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <p className="font-medium text-description text-sm sm:text-base">
                  {obj.description}
                </p>

                {/* Modo Edição Inline */}
                {isEditing ? (
                  <div className="flex items-center gap-2 pt-1">
                    <Textarea
                      className="min-h-20 rounded-xl text-sm"
                      onChange={(e) => setEditingDescription(e.target.value)}
                      value={editingDescription}
                    />
                    <div className="flex flex-col gap-1">
                      <Button
                        disabled={isUpdating}
                        onClick={() => handleSaveEdit(obj.id)}
                        size="icon"
                        variant="ghost"
                      >
                        <Save className="size-4 text-primary" />
                      </Button>
                      <Button
                        onClick={handleCancelEdit}
                        size="icon"
                        variant="ghost"
                      >
                        <X className="size-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p
                    className={`font-medium text-sm sm:text-base ${isResolved ? 'text-muted-foreground line-through' : 'text-description'}`}
                  >
                    {obj.description}
                  </p>
                )}
              </div>
            </div>

            {/* Ações */}
            <div className="flex shrink-0 items-center gap-2 self-end border-border border-t pt-3 sm:self-center sm:border-t-0 sm:pt-0">
              {/* Alterar Status (Resolve / Reativa) */}
              <Button
                className="h-8 rounded-full text-xs"
                disabled={isUpdating}
                onClick={() => handleToggleStatus(obj.id, obj.status)}
                size="sm"
                variant="outline"
              >
                {isResolved ? (
                  <>
                    <RotateCcw className="mr-1 size-3.5" /> Reativar
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-1 size-3.5 text-success" />{' '}
                    Concluir
                  </>
                )}
              </Button>

              {/* Editar */}
              {!isEditing && (
                <Button
                  className="h-8 w-8 rounded-full text-muted-foreground hover:text-heading-primary"
                  onClick={() => handleStartEdit(obj)}
                  size="icon"
                  variant="ghost"
                >
                  <Pencil className="size-4" />
                </Button>
              )}

              {/* Excluir */}
              <Button
                className="h-8 w-8 rounded-full text-destructive/70 hover:bg-destructive/10 hover:text-destructive"
                disabled={isDeleting}
                onClick={() => handleDelete(obj.id)}
                size="icon"
                variant="ghost"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
