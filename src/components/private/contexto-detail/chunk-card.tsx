'use client'

import { Clock, Volume2, Zap } from 'lucide-react'
import Link from 'next/link'
import { useCallback } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { CHUNK_TYPE_META } from '@/lib/context-detail/chunk-meta'
import { parseReviewDate } from '@/lib/formatted-date'
import { typeBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'
import type { Chunks } from '@/types/chunks'
import HighlightedSentence from '../acervo/chunks/highlighted-sentence'
import { Pill, Surface } from './primitives'
import { usePronunciation } from './use-pronunciation'

interface ChunkCardProps {
  chunk: Chunks
  speechLocale: string
}

export function ChunkCard({ chunk, speechLocale }: ChunkCardProps) {
  const { speak } = usePronunciation(speechLocale)
  const handleSpeak = useCallback(
    () => speak(chunk.expression),
    [speak, chunk.expression]
  )

  const formattedMeaning = chunk.meaning.join('\n')

  const typeMeta = CHUNK_TYPE_META[chunk.type]

  const endToday = new Date()
  endToday.setHours(23, 59, 59, 999)

  const rawNextReviewAt = chunk.userProgress.nextReviewAt ?? null
  const nextReviewAt = parseReviewDate(rawNextReviewAt)

  // Entra na fila de hoje se: nunca foi estudado (null), está atrasado
  // ou a revisão vence até o fim de hoje.
  const isNeverStudied = nextReviewAt === null
  const isDueOrOverdue = nextReviewAt !== null && nextReviewAt <= endToday

  const alert = isNeverStudied || isDueOrOverdue

  let reviewStatus: string
  if (isNeverStudied) {
    reviewStatus = 'Ainda não estudado'
  } else if (isDueOrOverdue) {
    reviewStatus = 'Revisão pendente'
  } else {
    reviewStatus = `Próx. revisão: ${chunk.userProgress.nextReviewAt}`
  }

  return (
    <Surface
      as="article"
      className={cn(
        'relative flex flex-col gap-4 overflow-hidden p-4 lg:flex-row lg:items-start lg:justify-between',
        alert && 'border-warning/40 bg-warning/5'
      )}
    >
      {alert ? (
        <span
          aria-hidden="true"
          className="bg-warning absolute inset-y-0 left-0 w-1"
        />
      ) : null}

      <div className="w-full min-w-0 flex-1 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Pill
            className={cn(
              typeBadgeStyles[chunk.type as keyof typeof typeBadgeStyles]
            )}
            tone={typeMeta.tone}
          >
            {typeMeta.label}
          </Pill>
          <span className="text-muted-foreground font-mono text-xs">
            {chunk.associativePhoneticMethod}
          </span>
          {alert ? (
            <Pill tone="warning">
              <Clock aria-hidden="true" className="size-3" />
              Na Fila de Hoje
            </Pill>
          ) : null}
        </div>

        <div className="flex w-full items-center gap-2">
          <h3 className="font-heading text-2xl font-bold tracking-tight uppercase">
            {chunk.expression}
          </h3>
          <Button
            aria-label={`Ouvir pronúncia de ${chunk.expression}`}
            className="bg-primary/10 text-primary hover:bg-primary/20 size-8 rounded-full"
            onClick={handleSpeak}
            size="icon"
            type="button"
            variant="ghost"
          >
            <Volume2 aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <p className="text-muted-foreground text-xs whitespace-pre-line italic">
          {formattedMeaning}
        </p>

        <blockquote className="border-primary/40 bg-muted/50 w-full rounded-r-lg border-l-2 py-2.5 pr-3 pl-4 text-sm italic">
          <HighlightedSentence
            className="text-[#1C192A] dark:text-zinc-300"
            sentence={`"${chunk.exampleSentence}"`}
            text="text-zinc-800 dark:text-zinc-100"
          />
        </blockquote>
      </div>

      <div className="border-border flex items-center justify-between gap-4 border-t pt-4 lg:min-w-48 lg:flex-col lg:items-end lg:justify-start lg:border-t-0 lg:pt-0">
        <div className="space-y-1 text-xs lg:text-right">
          <p className="text-muted-foreground">{reviewStatus}</p>
        </div>

        {alert ? (
          <Link
            className={cn(buttonVariants({ size: 'sm' }), 'rounded-full')}
            href={`/central-de-aprendizagem/${chunk.slug}`}
          >
            <Zap aria-hidden="true" />
            {isNeverStudied ? 'Estudar Agora' : 'Revisar Agora'}
          </Link>
        ) : (
          <Link
            className={cn(
              buttonVariants({ size: 'sm', variant: 'secondary' }),
              'rounded-full'
            )}
            href={`/acervo/${chunk.slug}`}
          >
            Detalhes
          </Link>
        )}
      </div>
    </Surface>
  )
}
