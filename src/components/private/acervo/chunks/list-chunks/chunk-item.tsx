'use client'

import { ArrowRight, Clock } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { ChunkSearchResult } from '@/services/chunks-service'
import { typeChunks } from '@/types/chunks'
import { CHUNK_PATH } from '@/utils/central-de-aprendizagem'
import HighlightedSentence from '../highlighted-sentence'

interface ChunkItemProps {
  chunk: ChunkSearchResult
}

export default function ChunkItem({ chunk }: ChunkItemProps) {
  const typeLabel =
    typeChunks.find((item) => item.value === chunk.type)?.label ?? chunk.type
  const slug = encodeURIComponent(chunk.slug)

  return (
    <article className="group border-border/90 bg-card relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-950/5 dark:border-zinc-800/90 dark:hover:shadow-purple-950/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-purple-600/0 via-purple-500/70 to-violet-500/0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 text-[11px] font-semibold text-purple-800 dark:border-violet-400/20 dark:bg-violet-500/15 dark:text-violet-200">
          {typeLabel}
        </span>

        <span className="text-muted-foreground flex shrink-0 items-center gap-1.5 text-[11px] tabular-nums">
          <Clock
            aria-hidden="true"
            className="size-3 shrink-0 text-purple-600/80 dark:text-violet-400/80"
          />
          <span className="sr-only">Próxima revisão: </span>
          {chunk.userProgress.nextReviewAt ?? 'Sem revisão agendada'}
        </span>
      </div>

      <div className="min-w-0 space-y-2.5">
        <div className="space-y-1">
          <h2 className="font-heading text-card-foreground text-lg leading-snug font-extrabold tracking-tight wrap-break-word uppercase sm:text-xl">
            {chunk.expression}
          </h2>
          {chunk.associativePhoneticMethod ? (
            <p className="text-muted-foreground text-xs font-medium">
              {chunk.associativePhoneticMethod}
            </p>
          ) : null}
        </div>

        <p className="text-foreground/85 line-clamp-2 text-sm leading-snug whitespace-pre-line">
          {chunk.meaning.join('\n')}
        </p>

        {chunk.exampleSentence ? (
          <div className="bg-muted/50 border-border/60 rounded-xl border px-3 py-2">
            <HighlightedSentence
              className="line-clamp-3 text-xs"
              sentence={chunk.exampleSentence}
            />
          </div>
        ) : null}
      </div>

      <div className="border-border/70 mt-auto flex items-center justify-between gap-2 border-t pt-3.5">
        <Button
          className="h-9 rounded-xl px-3 text-xs font-semibold text-purple-700 hover:bg-purple-500/10 dark:text-violet-300 dark:hover:bg-violet-500/15"
          nativeButton={false}
          render={<Link href={`/acervo/${slug}`} />}
          size="sm"
          variant="ghost"
        >
          Detalhes
        </Button>

        <Button
          className="h-9 gap-1.5 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:from-purple-700 hover:to-violet-700 hover:shadow-md hover:shadow-purple-600/20"
          nativeButton={false}
          render={<Link href={`${CHUNK_PATH}/${slug}`} />}
          size="sm"
        >
          <span>Praticar</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Button>
      </div>
    </article>
  )
}
