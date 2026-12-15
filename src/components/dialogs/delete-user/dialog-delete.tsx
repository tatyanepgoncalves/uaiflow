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
import type { User } from '@/types/user'

interface DialogDeleteProps {
  handleDelete: () => void
  isDeleting: boolean
  user: User | null
}

export default function DialogDelete({
  user,
  handleDelete,
  isDeleting,
}: DialogDeleteProps) {
  const firstName = user?.name?.trim().toLowerCase().split(/\s+/u)[0]

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            className="h-11 w-full gap-2 rounded-xl px-5 font-semibold whitespace-nowrap shadow-xs lg:w-auto"
            type="button"
            variant="destructive"
          />
        }
      >
        <Trash2 aria-hidden="true" className="size-4 shrink-0" />
        <span>Excluir Conta</span>
      </AlertDialogTrigger>

      <AlertDialogContent className="border-border/90 bg-card rounded-3xl p-6 sm:max-w-md dark:border-zinc-800/90">
        <AlertDialogHeader className="space-y-2 text-left">
          <AlertDialogTitle className="font-heading text-card-foreground text-lg font-bold tracking-tight">
            Você tem certeza absoluta
            {firstName ? (
              <>
                , <span className="capitalize">{firstName}</span>
              </>
            ) : null}
            ?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground text-sm leading-relaxed">
            Esta ação não pode ser desfeita. Isso excluirá permanentemente a sua
            conta, seus contextos e todo o histórico de aprendizagem.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-4 flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AlertDialogCancel
            className="h-10 rounded-xl px-4 font-semibold"
            disabled={isDeleting}
            variant="outline"
          >
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            className="h-10 rounded-xl px-5 font-semibold"
            disabled={isDeleting}
            onClick={handleDelete}
            variant="destructive"
          >
            {isDeleting ? 'Excluindo...' : 'Excluir permanentemente'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
