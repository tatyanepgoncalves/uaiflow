'use client'

import { RotateCcw, Sparkles } from 'lucide-react'
import DialogGenerateChunks from '@/components/dialogs/generate-chunks/dialog-generate-chunks'
import useButtonGenerateChunks from '@/components/dialogs/generate-chunks/hooks/use-button-generate-chunks'
import { Button } from '@/components/ui/button'

interface CloudEmptyProps {
  onRetry: () => void
  userContextId: string
  userContextSlug: string
}

export default function CloudEmpty({
  onRetry,
  userContextId,
  userContextSlug,
}: CloudEmptyProps) {
  const { mutation, handleClickGenerate } = useButtonGenerateChunks({
    userContextSlug,
  })

  return (
    <section className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-6 p-4 text-center">
      <div
        aria-hidden="true"
        className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl"
      >
        <Sparkles className="size-6" />
      </div>

      <div className="max-w-md space-y-1.5">
        <h2 className="font-heading text-heading-primary text-xl font-bold text-balance">
          Nenhum chunk para praticar hoje
        </h2>
        <p className="text-muted-foreground text-sm text-pretty">
          Gere novos chunks agora ou aguarde o próximo ciclo de revisão do seu
          algoritmo SRS.
        </p>
      </div>

      <div className="flex w-full max-w-sm flex-col items-stretch gap-2 sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
        {userContextId ? (
          <DialogGenerateChunks userContextId={userContextId} />
        ) : null}

        <Button
          className="rounded-full"
          disabled={mutation.isPending || !userContextSlug}
          onClick={handleClickGenerate}
        >
          {mutation.isPending ? 'Gerando...' : 'Gerar chunks com IA'}
        </Button>

        <Button
          className="rounded-full"
          onClick={onRetry}
          size="sm"
          variant="outline"
        >
          <RotateCcw className="mr-2 size-4" />
          Atualizar
        </Button>
      </div>
    </section>
  )
}
