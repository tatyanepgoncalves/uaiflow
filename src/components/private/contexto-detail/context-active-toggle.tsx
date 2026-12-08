'use client'

import { FlaskConical, Play } from 'lucide-react'
import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import useUpdateActiveUserContext from '@/hooks/user-contexto/use-update-active-user-context'
import type { UserContext } from '@/types/user-context'

interface ContextActiveToggleProps {
  context: UserContext
}

export default function ContextActiveToggle({
  context,
}: ContextActiveToggleProps) {
  const [open, setOpen] = useState(false)
  const { isUpdating, updateContext } = useUpdateActiveUserContext(context.slug)

  async function handleStatusChange(isActive: boolean) {
    if (isUpdating) {
      return
    }
    try {
      await updateContext(isActive)
      setOpen(false)
    } catch {
      // erro já tratado no hook
    }
  }

  function handleActivate() {
    return handleStatusChange(true)
  }

  function handleIncubate() {
    return handleStatusChange(false)
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!isUpdating) {
      setOpen(nextOpen)
    }
  }

  if (!context.isActive) {
    return (
      <Button
        aria-busy={isUpdating}
        className="h-11 rounded-full bg-(image:--gradient-brand) px-5 font-semibold text-white hover:bg-(image:--gradient-brand-hover) disabled:opacity-50"
        disabled={isUpdating}
        onClick={handleActivate}
        type="button"
      >
        <Play aria-hidden="true" className="mr-2 size-4" />
        {isUpdating ? 'Ativando...' : 'Ativar contexto'}
      </Button>
    )
  }

  return (
    <AlertDialog onOpenChange={handleOpenChange} open={open}>
      <AlertDialogTrigger
        render={
          <Button
            className="h-11 rounded-full px-5"
            disabled={isUpdating}
            type="button"
            variant="ghost"
          />
        }
      >
        <FlaskConical aria-hidden="true" className="mr-2 size-4" />
        Mover para incubação
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Mover para incubação?</AlertDialogTitle>
          <AlertDialogDescription>
            “{context.title}” sai da sua rotina de prática e a meta diária deixa
            de valer. Seus chunks e frases continuam salvos.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isUpdating} variant="ghost">
            Cancelar
          </AlertDialogCancel>
          <Button
            className="rounded-full"
            disabled={isUpdating}
            onClick={handleIncubate}
            type="button"
          >
            {isUpdating ? 'Movendo...' : 'Mover'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
