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
    <article className="bg-card flex h-full flex-col gap-4 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="bg-surface-container text-description-primary rounded-full px-2.5 py-1 text-xs font-semibold">
          {typeLabel}
        </span>

        <span className="text-text-tertiary flex items-center gap-1.5 text-xs">
          <Clock aria-hidden="true" className="size-3 shrink-0" />
          <span className="sr-only">Próxima revisão: </span>
          {chunk.userProgress.nextReviewAt ?? 'Sem revisão agendada'}
        </span>
      </div>

      <div className="space-y-2">
        <div className="space-y-0.5">
          <h2 className="font-heading text-heading-primary text-xl leading-snug font-bold wrap-break-word uppercase">
            {chunk.expression}
          </h2>
          {chunk.associativePhoneticMethod ? (
            <p className="text-text-tertiary text-xs">
              {chunk.associativePhoneticMethod}
            </p>
          ) : null}
        </div>

        <p className="text-description-primary line-clamp-2 text-sm whitespace-pre-line">
          {chunk.meaning.join('\n')}
        </p>

        {chunk.exampleSentence ? (
          <HighlightedSentence
            className="line-clamp-3 text-xs"
            sentence={chunk.exampleSentence}
          />
        ) : null}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        <Button
          className="text-primary-700 dark:text-secondary-300 -ml-2 rounded-full px-3 text-sm font-semibold"
          render={<Link href={`/acervo/${slug}`} />}
          size="sm"
          variant="ghost"
        >
          Detalhes
        </Button>

        <Button
          className="shadow-primary/20 hover:shadow-primary/30 h-9 gap-2 rounded-full bg-(image:--gradient-brand) px-4 font-semibold text-white shadow-sm transition-[transform,box-shadow,background-image] duration-200 hover:-translate-y-0.5 hover:bg-(image:--gradient-brand-hover) hover:shadow-md active:translate-y-0 active:scale-[0.98]"
          render={<Link href={`${CHUNK_PATH}/${slug}`} />}
        >
          Praticar
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
          />
        </Button>
      </div>
    </article>
  )
}
