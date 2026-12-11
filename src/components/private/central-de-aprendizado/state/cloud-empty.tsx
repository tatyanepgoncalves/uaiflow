'use client'

import { RotateCcw, Sparkles } from 'lucide-react'
import AddChunks from '@/components/dialogs/add-chunks/add-chunks'
import DialogGenerateChunks from '@/components/dialogs/dialog-generate-chunks'
import ExtractChunksDialog from '@/components/dialogs/extract-chunks/extract-chunks-dialog'
import { Button } from '@/components/ui/button'

interface CloudEmptyProps {
  languageId: string
  onRetry: () => void
  userContextSlug: string
}

export default function CloudEmpty({
  languageId,
  onRetry,
  userContextSlug,
}: CloudEmptyProps) {
  return (
    <section className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-6 p-4 text-center">
      <span
        aria-hidden="true"
        className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 flex size-14 items-center justify-center rounded-2xl"
      >
        <Sparkles className="size-6" />
      </span>

      <div className="max-w-md space-y-1.5">
        <h2 className="font-heading text-heading-primary text-xl font-bold text-balance">
          Nenhum chunk para praticar hoje
        </h2>
        <p className="text-description-primary text-sm text-pretty">
          Gere novos chunks agora ou aguarde o próximo ciclo de revisão do seu
          algoritmo SRS.
        </p>
      </div>

      <div className="flex w-full max-w-sm flex-col gap-2 sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
        <DialogGenerateChunks userContextSlug={userContextSlug} />
        <ExtractChunksDialog userContextSlug={userContextSlug} />

        <AddChunks languageId={languageId} userContextSlug={userContextSlug} />

        <Button className="h-11 rounded-full" onClick={onRetry} variant="ghost">
          <RotateCcw aria-hidden="true" className="mr-2 size-4" />
          Atualizar
        </Button>
      </div>
    </section>
  )
}
