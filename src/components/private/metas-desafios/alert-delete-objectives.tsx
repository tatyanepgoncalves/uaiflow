import { Trash2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import type { Objectives } from '@/types/objectives'

interface AlertDeleteObjectivesProps {
  handleDelete: (id: string) => void
  isDeleting: boolean
  objective: Objectives
}

export default function AlertDeleteObjectives({
  handleDelete,
  isDeleting,
  objective,
}: AlertDeleteObjectivesProps) {
  const label = objective.type === 'GOAL' ? 'meta' : 'dificuldade'
  const handleConfirmDelete = () => handleDelete(objective.id)

  return (
    <AlertDialog>
      {/* O trigger só ABRE o diálogo; a exclusão acontece na confirmação. */}
      <AlertDialogTrigger
        render={
          <Button
            aria-label={`Excluir ${label}`}
            className="text-destructive/70 hover:bg-destructive/10 hover:text-destructive"
            disabled={isDeleting}
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <Trash2 className="size-3.5 shrink-0" />
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir {label}?</AlertDialogTitle>
          <AlertDialogDescription>
            “{objective.title}” será removida permanentemente. Essa ação não
            pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel className="" variant="ghost">
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isDeleting}
            onClick={handleConfirmDelete}
            variant="destructive"
          >
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
