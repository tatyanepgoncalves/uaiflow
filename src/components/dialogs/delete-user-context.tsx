'use client'

import { Trash2 } from 'lucide-react'
import { useCallback } from 'react'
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
import useDeleteUserContext from '@/hooks/user-contexto/use-delete-user-context'
import type { UserContext } from '@/types/user-context'

interface DeleteUserContextProps {
  context: UserContext
  slug: string
}

export default function DeleteUserContext({
  slug,
  context,
}: DeleteUserContextProps) {
  const { mutation } = useDeleteUserContext(slug)
  const handleDelete = useCallback(() => mutation.mutate(), [mutation])

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button nativeButton={false} size="icon-sm" variant="destructive" />
        }
      >
        <Trash2 />
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Você tem certeza absoluta?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta ação não pode ser desfeita. Isso excluirá permanentemente o
            contexto <strong>{context.title}</strong> de nossos servidores.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} variant="destructive">
            {mutation.isPending ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
