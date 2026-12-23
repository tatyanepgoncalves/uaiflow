'use client'

import { Loader2, RotateCcw, Sparkles } from 'lucide-react'
import AddChunks from '@/components/dialogs/add-chunks/add-chunks'
import ExtractChunksDialog from '@/components/dialogs/extract-chunks/extract-chunks-dialog'
import { Button } from '@/components/ui/button'

interface CloudEmptyProps {
  canGenerateToday?: boolean
  isGenerating?: boolean
  languageId: string
  onGenerateToday: () => void
  onRetry: () => void
  userContextSlug: string
}

export default function CloudEmpty({
  canGenerateToday = true,
  isGenerating = false,
  languageId,
  onGenerateToday,
  onRetry,
  userContextSlug,
}: CloudEmptyProps) {
  return (
    <section className="border-border/90 bg-card relative flex min-h-[48dvh] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border border-dashed px-5 py-12 text-center sm:px-8 dark:border-zinc-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
      />

      {/* Atualizar discreto no canto superior direito */}
      <Button
        aria-label="Atualizar lista de expressões"
        className="text-muted-foreground hover:text-foreground absolute top-4 right-4 size-9 rounded-full"
        disabled={isGenerating}
        onClick={onRetry}
        size="icon"
        title="Atualizar"
        type="button"
        variant="ghost"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
      </Button>

      <span
        aria-hidden="true"
        className="relative flex size-15 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/25"
      >
        <Sparkles className="size-7" />
      </span>

      <div className="relative max-w-md space-y-2">
        <span className="inline-flex rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
          Nada pendente
        </span>
        <h2 className="font-heading text-card-foreground text-xl font-extrabold tracking-tight text-balance sm:text-2xl">
          {canGenerateToday
            ? 'Seu treino de hoje ainda está vazio'
            : 'Expressões de hoje já geradas'}
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
          {canGenerateToday
            ? 'Comece gerando suas expressões do dia. Se preferir, você também pode tirar expressões de um vídeo ou texto, ou adicionar manualmente.'
            : 'Você já criou suas expressões do dia. Se quiser, pode tirar expressões de um vídeo ou texto ou adicionar manualmente.'}
        </p>
      </div>

      <div className="relative flex w-full max-w-xs flex-col items-center gap-4">
        {canGenerateToday ? (
          <Button
            className="h-12 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 text-sm font-semibold text-white shadow-md shadow-purple-600/25 transition hover:from-purple-700 hover:to-violet-700"
            disabled={isGenerating}
            onClick={onGenerateToday}
            type="button"
          >
            {isGenerating ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <Sparkles aria-hidden="true" className="size-4" />
            )}
            <span>
              {isGenerating ? 'Gerando seu treino...' : 'Treino de hoje'}
            </span>
          </Button>
        ) : null}

        {/* Ações secundárias claras */}
        <div
          className={
            canGenerateToday
              ? 'border-border/60 flex w-full flex-col items-center gap-2 border-t pt-4'
              : 'flex w-full flex-col items-center gap-2'
          }
        >
          <span className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
            Ou adicione do seu jeito
          </span>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
            <ExtractChunksDialog userContextSlug={userContextSlug} />
            <AddChunks
              languageId={languageId}
              userContextSlug={userContextSlug}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
