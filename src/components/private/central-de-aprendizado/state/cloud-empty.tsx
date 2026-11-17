'use client'

import DialogGenerateChunks from '@/components/dialogs/generate-chunks/dialog-generate-chunks'
import useButtonGenerateChunks from '@/components/dialogs/generate-chunks/hooks/use-button-generate-chunks'
import { Button } from '@/components/ui/button'

interface CloudEmptyProps {
  userContextId: string
  userContextSlug: string
}

export default function CloudEmpty({ userContextId, userContextSlug }: CloudEmptyProps) {
  const { mutation, handleClickGenerate } = useButtonGenerateChunks({ userContextSlug })

  return (
    <section className="flex h-screen max-h-[70vh] flex-col items-center justify-center gap-3 p-4 md:min-h-[60vh] lg:max-h-[82vh]">
      <div className="text-center">
        <h2 className="font-semibold text-lg text-zinc-700 dark:text-zinc-300">
          Nenhum chunk disponível para prática hoje.
        </h2>
        <p className="text-sm text-zinc-500">
          Crie novos chunks ou aguarde o ciclo de revisão do seu algoritmo SRS.
        </p>
      </div>

      <div className="flex flex-col items-center space-y-2">
        <h3 className="font-medium text-md text-zinc-600 dark:text-zinc-400">
          Gostaria de gerar chunks para aprendizagem?
        </h3>
        <DialogGenerateChunks userContextId={userContextId} />

        <Button disabled={mutation.isPending} onClick={handleClickGenerate}>
          {mutation.isPending ? 'Gerando...' : 'Gerar chunks via IA'}
        </Button>
      </div>
    </section>
  )
}
