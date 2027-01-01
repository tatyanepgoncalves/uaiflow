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
        className="h-10 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 disabled:opacity-50 sm:h-11 sm:text-sm"
        disabled={isUpdating}
        nativeButton={false}
        onClick={handleActivate}
        type="button"
      >
        <Play aria-hidden="true" className="size-4 shrink-0" />
        <span>{isUpdating ? 'Ativando...' : 'Ativar contexto'}</span>
      </Button>
    )
  }

  return (
    <AlertDialog onOpenChange={handleOpenChange} open={open}>
      <AlertDialogTrigger
        render={
          <Button
            className="border-border/90 h-10 gap-2 rounded-xl px-4 text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10 sm:h-11 sm:text-sm"
            disabled={isUpdating}
            nativeButton={false}
            type="button"
            variant="outline"
          />
        }
      >
        <FlaskConical aria-hidden="true" className="size-4 shrink-0" />
        <span>Mover para incubação</span>
      </AlertDialogTrigger>

      <AlertDialogContent className="border-border/90 bg-card rounded-3xl p-6 sm:max-w-md dark:border-zinc-800/90">
        <AlertDialogHeader className="space-y-2 text-left">
          <AlertDialogTitle className="font-heading text-card-foreground text-lg font-bold tracking-tight">
            Mover para incubação?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground text-sm leading-relaxed">
            “{context.title}” sai da sua rotina de prática e a meta diária deixa
            de valer. Seus chunks e frases continuam salvos.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mt-4 flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AlertDialogCancel
            className="h-10 rounded-xl px-4 font-semibold"
            disabled={isUpdating}
            variant="outline"
          >
            Cancelar
          </AlertDialogCancel>
          <Button
            className="h-10 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 font-semibold text-white hover:from-purple-700 hover:to-violet-700"
            disabled={isUpdating}
            nativeButton={false}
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
