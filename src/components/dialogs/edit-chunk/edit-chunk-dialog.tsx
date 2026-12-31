'use client'

import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import useEditChunkForm from '@/hooks/dialogs/use-edit-chunk-form'
import useUpdateChunk from '@/hooks/dialogs/use-update-chunk'
import type { Chunks } from '@/types/chunks'
import EditChunkForm from './edit-chunk-form'

interface EditChunkDialogProps {
  chunk: Chunks
}

export default function EditChunkDialog({ chunk }: EditChunkDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { isUpdating, updateChunk } = useUpdateChunk(chunk.slug)

  const handleClose = () => setIsOpen(false)

  const form = useEditChunkForm({
    chunk,
    onSubmit: updateChunk,
    onSuccess: handleClose,
  })

  const formId = `${form.id}-form`

  let statusMessage = 'Altere pelo menos um campo para salvar'

  if (form.didClearRequiredField) {
    statusMessage = 'Não deixe campos obrigatórios preenchidos em branco'
  } else if (form.hasChanges) {
    statusMessage = `${Object.keys(form.body).length} alteração(ões) pronta(s)`
  }

  return (
    <Tooltip>
      <Dialog onOpenChange={setIsOpen} open={isOpen}>
        <TooltipTrigger
          render={
            <DialogTrigger
              render={<Button nativeButton={false} variant="outline" />}
            />
          }
        >
          <Pencil
            aria-hidden="true"
            className="size-4 shrink-0 text-violet-500"
          />
        </TooltipTrigger>

        <TooltipContent>
          <p>
            Atualizar expressão{' '}
            <strong className="uppercase">{chunk.expression}</strong>
          </p>
        </TooltipContent>

        <DialogContent className="no-scrollbar max-h-[90dvh] overflow-y-auto border-zinc-200 bg-white sm:max-w-4xl dark:border-zinc-800 dark:bg-zinc-950">
          <DialogHeader>
            <DialogTitle className="flex flex-wrap items-center gap-2 text-lg">
              <span>Atualizar expressão</span>
              <span className="rounded-md bg-purple-500/15 px-2 py-0.5 font-semibold text-purple-700 uppercase dark:text-purple-300">
                {chunk.expression}
              </span>
            </DialogTitle>
            <DialogDescription className="text-zinc-500 dark:text-zinc-400">
              Ajuste os campos necessários. Apenas alterações válidas serão
              enviadas.
            </DialogDescription>
          </DialogHeader>

          {isOpen ? (
            <>
              <EditChunkForm chunk={chunk} form={form} formId={formId} />

              <DialogFooter className="border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                <span className="mr-auto text-xs text-zinc-400">
                  {statusMessage}
                </span>

                <Button
                  disabled={isUpdating}
                  nativeButton={false}
                  onClick={handleClose}
                  type="button"
                  variant="ghost"
                >
                  Cancelar
                </Button>

                <Button
                  className="bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-50"
                  disabled={!form.canSubmit || isUpdating}
                  form={formId}
                  nativeButton={false}
                  type="submit"
                >
                  {isUpdating ? 'Atualizando...' : 'Salvar alterações'}
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Tooltip>
  )
}
