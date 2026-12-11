'use client'

import { Plus, Sparkles, X } from 'lucide-react'
import type { ChangeEvent, FormEvent, MouseEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import useButtonGenerateChunks from '@/hooks/chunks/use-button-generate-chunks'

interface DialogGenerateChunksProps {
  userContextSlug: string
}

interface Observation {
  id: number
  value: string
}

export default function DialogGenerateChunks({
  userContextSlug,
}: DialogGenerateChunksProps) {
  const [open, setOpen] = useState(false)
  const [observations, setObservations] = useState<Observation[]>([
    { id: 0, value: '' },
  ])
  const nextObservationId = useRef(1)
  const observationsForRequest = observations
    .map(({ value }) => value.trim())
    .filter((value) => value.length > 0)
  const data =
    observationsForRequest.length > 0
      ? { observation: observationsForRequest }
      : {}

  const { handleClickGenerate, mutation } = useButtonGenerateChunks({
    data,
    userContextSlug,
  })

  useEffect(() => {
    if (!mutation.isSuccess) {
      return
    }

    setOpen(false)
    setObservations([{ id: 0, value: '' }])
    nextObservationId.current = 1
  }, [mutation.isSuccess])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    handleClickGenerate()
  }

  function handleObservationChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const observationId = Number(event.currentTarget.dataset.observationId)
    const { value } = event.currentTarget

    setObservations((current) =>
      current.map((observation) =>
        observation.id === observationId
          ? { ...observation, value }
          : observation
      )
    )
  }

  function addObservation() {
    if (observations.length >= 10) {
      return
    }

    const id = nextObservationId.current
    nextObservationId.current += 1
    setObservations((current) =>
      current.length < 10 ? [...current, { id, value: '' }] : current
    )
  }

  function removeObservation(event: MouseEvent<HTMLButtonElement>) {
    const observationId = Number(event.currentTarget.dataset.observationId)

    setObservations((current) =>
      current.length > 1
        ? current.filter((observation) => observation.id !== observationId)
        : current
    )
  }

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger
        render={
          <Button
            className="h-11 rounded-full bg-(image:--gradient-brand) px-6 text-white hover:bg-(image:--gradient-brand-hover)"
            type="button"
          />
        }
      >
        <Sparkles aria-hidden="true" className="mr-2 size-4" />
        Gerar chunks
      </DialogTrigger>

      <DialogContent className="no-scrollbar max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Gerar chunks com IA</DialogTitle>
          <DialogDescription>
            Adicione observações para orientar a geração. Elas são opcionais;
            você pode informar até 10, com no máximo 500 caracteres cada.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {observations.map((item, index) => (
              <div className="space-y-2" key={item.id}>
                <div className="flex items-center justify-between gap-2">
                  <label
                    className="text-heading-primary text-sm font-medium"
                    htmlFor={`chunk-observation-${item.id}`}
                  >
                    Observação {index + 1}
                  </label>
                  {observations.length > 1 ? (
                    <Button
                      aria-label={`Remover observação ${index + 1}`}
                      data-observation-id={item.id}
                      disabled={mutation.isPending}
                      onClick={removeObservation}
                      size="icon-sm"
                      type="button"
                      variant="ghost"
                    >
                      <X aria-hidden="true" />
                    </Button>
                  ) : null}
                </div>
                <Textarea
                  data-observation-id={item.id}
                  disabled={mutation.isPending}
                  id={`chunk-observation-${item.id}`}
                  maxLength={500}
                  onChange={handleObservationChange}
                  placeholder="Ex.: Priorize expressões usadas em conversas informais."
                  value={item.value}
                />
                <p className="text-muted-foreground text-right text-xs">
                  {item.value.length}/500
                </p>
              </div>
            ))}
          </div>

          <Button
            className="w-full"
            disabled={mutation.isPending || observations.length >= 10}
            onClick={addObservation}
            type="button"
            variant="outline"
          >
            <Plus aria-hidden="true" className="mr-2 size-4" />
            Adicionar observação
          </Button>

          <DialogFooter>
            <DialogClose
              render={
                <Button
                  disabled={mutation.isPending}
                  type="button"
                  variant="outline"
                />
              }
            >
              Cancelar
            </DialogClose>
            <Button disabled={mutation.isPending} type="submit">
              {mutation.isPending ? 'Gerando...' : 'Gerar chunks'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
