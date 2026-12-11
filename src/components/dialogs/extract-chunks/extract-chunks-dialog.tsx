'use client'

import { Film } from 'lucide-react'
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
            className="h-11 rounded-full px-5"
            type="button"
            variant="outline"
          />
        }
      >
        <Film aria-hidden="true" className="mr-2 size-4" />
        Extrair chunks
      </DialogTrigger>

      <DialogContent className="no-scrollbar max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Extrair chunks de uma fonte</DialogTitle>
          <DialogDescription>
            Informe uma transcrição, um link público ou os dados de um capítulo
            para extrair chunks com IA.
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          noValidate
          onSubmit={extractFlow.handleSubmit}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="extract-source-type">Fonte</Label>
              <Select
                disabled={extractFlow.mutation.isPending}
                onValueChange={extractFlow.handleSourceTypeChange}
                value={extractFlow.sourceType}
              >
                <SelectTrigger className="max-w-none" id="extract-source-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SOURCE_TYPES.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="extract-quantity">Quantidade de chunks</Label>
              <Input
                aria-invalid={Boolean(extractFlow.validationErrors.quantity)}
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

          <div className="space-y-2">
            <Label htmlFor="extract-observations">Observações (opcional)</Label>
            <Textarea
              aria-invalid={Boolean(extractFlow.observationError)}
              className="min-h-20"
              disabled={extractFlow.mutation.isPending}
              id="extract-observations"
              maxLength={5009}
              onChange={extractFlow.handleObservationsChange}
              placeholder="Uma observação por linha (até 10, com 500 caracteres cada)."
              value={extractFlow.observationsText}
            />
            <FormError message={extractFlow.observationError} />
          </div>

          <DialogFooter>
            <DialogClose
              render={
                <Button
                  disabled={extractFlow.mutation.isPending}
                  type="button"
                  variant="outline"
                />
              }
            >
              Cancelar
            </DialogClose>
            <Button disabled={extractFlow.mutation.isPending} type="submit">
              {extractFlow.mutation.isPending
                ? 'Extraindo...'
                : 'Extrair chunks'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
