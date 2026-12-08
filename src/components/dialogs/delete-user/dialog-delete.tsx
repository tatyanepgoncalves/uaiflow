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
            className="h-10 w-full rounded-md lg:w-fit"
            variant="destructive"
          />
        }
      >
        <Trash2 />
        <p>Excluir Conta</p>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Você tem certeza absoluta,{' '}
            <span className="capitalize">{firstName}?</span>
          </AlertDialogTitle>
          <AlertDialogDescription>
            Esta ação não pode ser desfeita. Isso excluirá permanentemente a sua
            conta de nossos servidores.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} variant="destructive">
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
