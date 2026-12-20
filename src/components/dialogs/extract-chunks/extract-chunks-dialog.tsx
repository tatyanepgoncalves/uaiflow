'use client'

import { Film, Sparkles } from 'lucide-react'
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import useExtractChunksDialog from '@/hooks/dialogs/use-extract-chunks-dialog'
import { FormError } from './form-error'
import { SourceFields } from './source-field'
import { SOURCE_TYPES } from './types'

interface ExtractChunksDialogProps {
  userContextSlug: string
}

export default function ExtractChunksDialog({
  userContextSlug,
}: ExtractChunksDialogProps) {
  const extractFlow = useExtractChunksDialog({ userContextSlug })

  return (
    <Dialog onOpenChange={extractFlow.setOpen} open={extractFlow.open}>
      <DialogTrigger
        render={
          <Button
            className="border-border/90 h-11 gap-2 rounded-xl px-5 font-semibold hover:border-purple-500/35 hover:bg-purple-500/10 dark:hover:bg-violet-500/15"
            nativeButton={false}
            type="button"
            variant="outline"
          />
        }
      >
        <Film aria-hidden="true" className="size-4 shrink-0" />
        <span>Extrair blocos</span>
      </DialogTrigger>

      <DialogContent className="border-border/90 bg-card text-card-foreground no-scrollbar max-h-[88dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border p-5 shadow-2xl sm:max-w-xl sm:p-6 dark:border-zinc-800/90">
        <DialogHeader className="flex flex-row items-center gap-3.5 space-y-0 text-left">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <Film aria-hidden="true" className="size-5" />
          </div>

          <div className="min-w-0 space-y-0.5">
            <DialogTitle className="font-heading text-card-foreground text-lg font-extrabold tracking-tight">
              Extrair blocos de uma fonte
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-xs leading-relaxed">
              Informe uma transcrição, um link público ou os dados de um
              capítulo para extrair blocos de frases com IA.
            </DialogDescription>
          </div>
        </DialogHeader>

        <form
          className="space-y-4 pt-2"
          noValidate
          onSubmit={extractFlow.handleSubmit}
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="min-w-0 space-y-1.5">
              <Label
                className="text-foreground text-xs font-semibold"
                htmlFor="extract-source-type"
              >
                Fonte
              </Label>
              <Select
                disabled={extractFlow.mutation.isPending}
                onValueChange={extractFlow.handleSourceTypeChange}
                value={extractFlow.sourceType}
              >
                <SelectTrigger
                  className="bg-background/80 border-border/80 h-11! w-full max-w-none rounded-xl text-xs sm:text-sm"
                  id="extract-source-type"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border/90 bg-card rounded-xl">
                  {SOURCE_TYPES.map((option) => (
                    <SelectItem
                      className="text-xs sm:text-sm"
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="min-w-0 space-y-1.5">
              <Label
                className="text-foreground text-xs font-semibold"
                htmlFor="extract-quantity"
              >
                Quantidade de blocos
              </Label>
              <Input
                aria-invalid={Boolean(extractFlow.validationErrors.quantity)}
                className="bg-background/80 border-border/80 h-11 w-full rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
                disabled={extractFlow.mutation.isPending}
                id="extract-quantity"
                max={5}
                min={1}
                onChange={extractFlow.handleQuantityChange}
                step={1}
                type="number"
                value={extractFlow.quantity}
              />
              <FormError message={extractFlow.validationErrors.quantity} />
            </div>
          </div>

          <SourceFields
            chapter={extractFlow.chapter}
            disabled={extractFlow.mutation.isPending}
            episode={extractFlow.episode}
            errors={extractFlow.validationErrors}
            mediaTitle={extractFlow.mediaTitle}
            mediaType={extractFlow.mediaType}
            onChapterChange={extractFlow.handleChapterChange}
            onEpisodeChange={extractFlow.handleEpisodeChange}
            onMediaTitleChange={extractFlow.handleMediaTitleChange}
            onMediaTypeChange={extractFlow.handleMediaTypeChange}
            onSeasonChange={extractFlow.handleSeasonChange}
            onTranscriptChange={extractFlow.handleTranscriptChange}
            onUrlChange={extractFlow.handleUrlChange}
            season={extractFlow.season}
            sourceType={extractFlow.sourceType}
            transcript={extractFlow.transcript}
            url={extractFlow.url}
          />

          <div className="space-y-1.5">
            <Label
              className="text-foreground text-xs font-semibold"
              htmlFor="extract-observations"
            >
              Observações (opcional)
            </Label>
            <Textarea
              aria-invalid={Boolean(extractFlow.observationError)}
              className="bg-background/80 border-border/80 min-h-20 resize-none rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
              disabled={extractFlow.mutation.isPending}
              id="extract-observations"
              maxLength={5009}
              onChange={extractFlow.handleObservationsChange}
              placeholder="Uma observação por linha (até 10, com 500 caracteres cada)."
              value={extractFlow.observationsText}
            />
            <FormError message={extractFlow.observationError} />
          </div>

          <DialogFooter className="border-border/70 flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button
                  className="h-10 w-full rounded-xl px-4 font-semibold sm:w-auto"
                  disabled={extractFlow.mutation.isPending}
                  type="button"
                  variant="outline"
                />
              }
            >
              Cancelar
            </DialogClose>
            <Button
              className="h-10 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 font-semibold text-white shadow-sm shadow-purple-600/20 hover:from-purple-700 hover:to-violet-700 sm:w-auto"
              disabled={extractFlow.mutation.isPending}
              type="submit"
            >
              <Sparkles aria-hidden="true" className="size-4 shrink-0" />
              <span>
                {extractFlow.mutation.isPending
                  ? 'Extraindo...'
                  : 'Extrair blocos'}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
