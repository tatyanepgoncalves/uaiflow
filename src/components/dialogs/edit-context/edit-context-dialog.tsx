'use client'

import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import useUpdateUserContext from '@/hooks/user-contexto/use-update-user-context'
import type { UserContext } from '@/types/user-context'
import EditContextForm from './edit-context-form'

interface EditContextDialogProps {
  context: UserContext
}

export default function EditContextDialog({ context }: EditContextDialogProps) {
  const [open, setOpen] = useState(false)
  const { isUpdating, updateContext } = useUpdateUserContext(context.slug)

  function handleClose() {
    setOpen(false)
  }

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger
        render={
          <Button
            className="bg-surface-container text-heading-primary hover:bg-surface-container-high h-11 rounded-full px-5"
            nativeButton={false}
            type="button"
            variant="ghost"
          />
        }
      >
        <Pencil aria-hidden="true" className="mr-2 size-4" />
        Editar
      </DialogTrigger>

      <DialogContent className="no-scrollbar z-50 max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Editar contexto</DialogTitle>
          <DialogDescription>
            Ajuste o título, os níveis, a meta diária e os interesses. O idioma
            não pode ser alterado.
          </DialogDescription>
        </DialogHeader>

        {open ? (
          <EditContextForm
            context={context}
            isUpdating={isUpdating}
            onCancel={handleClose}
            onSubmit={updateContext}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
