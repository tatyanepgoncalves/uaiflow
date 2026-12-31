'use client'

import { Trash } from 'lucide-react'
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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'
import type { Chunks } from '@/types/chunks'
import { Button } from '../ui/button'

interface DeleteChunkAlertProps {
  chunk: Chunks
}

export default function DeleteChunkAlert({ chunk }: DeleteChunkAlertProps) {
  const { mutation } = useChunkDetail(chunk.slug)

  return (
    <Tooltip>
      <AlertDialog>
        <TooltipTrigger
          render={
            <AlertDialogTrigger
              render={<Button nativeButton={false} variant="destructive" />}
            />
          }
        >
          <Trash />
        </TooltipTrigger>

        <TooltipContent>
          Remover expressão{' '}
          <strong className="uppercase">{chunk.expression}</strong>
        </TooltipContent>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza de que deseja excluir a expressão{' '}
              <strong className="uppercase">{chunk.expression}</strong> ? Esta
              ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              render={
                <Button
                  disabled={mutation.isPending}
                  nativeButton={false}
                  onClick={() => mutation.mutate()}
                />
              }
            >
              {mutation.isPending ? 'Excluindo...' : 'Excluir'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Tooltip>
  )
}
