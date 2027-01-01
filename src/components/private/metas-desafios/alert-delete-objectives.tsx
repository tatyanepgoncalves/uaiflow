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
      <AlertDialogTrigger
        render={
          <Button
            aria-label={`Excluir ${label}`}
            className="text-destructive/75 hover:bg-destructive/10 hover:text-destructive cursor-pointer rounded-lg"
            disabled={isDeleting}
            nativeButton={false}
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <Trash2 aria-hidden="true" className="size-3.5 shrink-0" />
      </AlertDialogTrigger>

      <AlertDialogContent className="border-border/90 bg-card rounded-3xl dark:border-zinc-800/90">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-heading text-card-foreground font-bold">
            Excluir {label}?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            “{objective.title}” será removida permanentemente. Essa ação não
            pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel
            className="cursor-pointer rounded-xl text-xs font-semibold sm:text-sm"
            variant="ghost"
          >
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            className="cursor-pointer rounded-xl text-xs font-semibold sm:text-sm"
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
