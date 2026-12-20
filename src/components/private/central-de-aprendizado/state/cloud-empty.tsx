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
    <section className="border-border/90 bg-card relative flex min-h-[48dvh] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border border-dashed px-5 py-12 text-center sm:px-8 dark:border-zinc-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <span
        aria-hidden="true"
        className="relative flex size-15 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/25"
      >
        <Sparkles className="size-7" />
      </span>

      <div className="relative max-w-md space-y-2">
        <span className="inline-flex rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
          Fila SRS vazia
        </span>
        <h2 className="font-heading text-card-foreground text-xl font-extrabold tracking-tight text-balance sm:text-2xl">
          Nenhum bloco de frase para praticar hoje
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
          Gere novos blocos de frases agora, extraia expressões de um conteúdo
          ou aguarde o próximo ciclo de revisão do seu algoritmo SRS.
        </p>
      </div>

      <div className="relative flex w-full max-w-sm flex-col gap-2.5 sm:max-w-2xl sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
        <DialogGenerateChunks userContextSlug={userContextSlug} />
        <ExtractChunksDialog userContextSlug={userContextSlug} />
        <AddChunks languageId={languageId} userContextSlug={userContextSlug} />

        <Button
          className="border-border/90 h-11 w-full gap-2 rounded-xl px-4 text-xs font-semibold hover:bg-purple-500/10 sm:w-auto sm:text-sm dark:hover:bg-violet-500/15"
          onClick={onRetry}
          type="button"
          variant="outline"
        >
          <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
          <span>Atualizar</span>
        </Button>
      </div>
    </section>
  )
}
