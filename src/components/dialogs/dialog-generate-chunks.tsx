'use client'

import { Plus, Sparkles, X } from 'lucide-react'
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
import useGenerateChunksDialog from '@/hooks/dialogs/use-generate-chunks-dialog'
import { Label } from '../ui/label'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'

interface DialogGenerateChunksProps {
  userContextSlug: string
}

export default function DialogGenerateChunks({
  userContextSlug,
}: DialogGenerateChunksProps) {
  const dialog = useGenerateChunksDialog({ userContextSlug })

  return (
    <Tooltip>
      <Dialog onOpenChange={dialog.setOpen} open={dialog.open}>
        <TooltipTrigger
          render={
            <DialogTrigger
              render={
                <Button
                  className="h-11 gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 font-semibold text-purple-800 hover:border-purple-500/50 hover:bg-purple-500/15 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200 dark:hover:bg-violet-500/25"
                  nativeButton={false}
                  type="button"
                  variant="outline"
                />
              }
            />
          }
        >
          <Sparkles aria-hidden="true" className="size-4 shrink-0" />
          <span>Gerar blocos</span>
        </TooltipTrigger>

        <TooltipContent className="text-center">
          <p>Gerar blocos com IA de acordo com as observações encaminhadas.</p>
        </TooltipContent>

        <DialogContent className="border-border/90 bg-card text-card-foreground no-scrollbar max-h-[88dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border p-5 shadow-2xl sm:max-w-lg sm:p-6 dark:border-zinc-800/90">
          <DialogHeader className="flex flex-row items-center gap-3.5 space-y-0 text-left">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
              <Sparkles aria-hidden="true" className="size-5" />
            </div>

            <div className="min-w-0 space-y-0.5">
              <DialogTitle className="font-heading text-card-foreground text-lg font-extrabold tracking-tight">
                Gerar blocos com IA
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-xs leading-relaxed">
                Adicione até 10 observações opcionais (máx. 500 caracteres cada)
                para direcionar os exemplos gerados.
              </DialogDescription>
            </div>
          </DialogHeader>

          <form className="space-y-4 pt-2" onSubmit={dialog.handleSubmit}>
            <div className="space-y-3">
              {dialog.observations.map((item, index) => (
                <div
                  className="border-border/80 bg-muted/40 space-y-2 rounded-2xl border p-3.5 dark:bg-zinc-900/50"
                  key={item.id}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Label
                      className="text-foreground text-xs font-semibold"
                      htmlFor={`chunk-observation-${item.id}`}
                    >
                      Observação {index + 1}
                    </Label>
                    {dialog.observations.length > 1 ? (
                      <Button
                        aria-label={`Remover observação ${index + 1}`}
                        className="text-muted-foreground hover:text-destructive size-7 rounded-lg"
                        data-observation-id={item.id}
                        disabled={dialog.mutation.isPending}
                        nativeButton={false}
                        onClick={dialog.removeObservation}
                        size="icon-sm"
                        type="button"
                        variant="ghost"
                      >
                        <X aria-hidden="true" className="size-3.5" />
                      </Button>
                    ) : null}
                  </div>
                  <Textarea
                    className="bg-background/80 border-border/80 min-h-20 resize-none rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
                    data-observation-id={item.id}
                    disabled={dialog.mutation.isPending}
                    id={`chunk-observation-${item.id}`}
                    maxLength={500}
                    onChange={dialog.handleObservationChange}
                    placeholder="Ex.: Priorize expressões usadas em conversas informais."
                    value={item.value}
                  />
                  <p className="text-muted-foreground text-right text-[11px] tabular-nums">
                    {item.value.length}/500
                  </p>
                </div>
              ))}
            </div>

            <Button
              className="border-border/90 h-10 w-full gap-2 rounded-xl text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10"
              disabled={
                dialog.mutation.isPending || dialog.observations.length >= 10
              }
              nativeButton={false}
              onClick={dialog.addObservation}
              type="button"
              variant="outline"
            >
              <Plus aria-hidden="true" className="size-4 shrink-0" />
              <span>
                Adicionar observação ({dialog.observations.length}/10)
              </span>
            </Button>

            <DialogFooter className="border-border/70 flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
              <DialogClose
                render={
                  <Button
                    className="h-10 w-full rounded-xl px-4 font-semibold sm:w-auto"
                    disabled={dialog.mutation.isPending}
                    nativeButton={false}
                    type="button"
                    variant="outline"
                  />
                }
              >
                Cancelar
              </DialogClose>
              <Button
                className="h-10 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 font-semibold text-white shadow-sm shadow-purple-600/20 hover:from-purple-700 hover:to-violet-700 sm:w-auto"
                disabled={dialog.mutation.isPending}
                nativeButton={false}
                type="submit"
              >
                <Sparkles aria-hidden="true" className="size-4 shrink-0" />
                <span>
                  {dialog.mutation.isPending ? 'Gerando...' : 'Gerar blocos'}
                </span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Tooltip>
  )
}
