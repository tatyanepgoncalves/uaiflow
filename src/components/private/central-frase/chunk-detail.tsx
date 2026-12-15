import { BookOpen } from 'lucide-react'
import { CEFR_TONE } from '@/lib/cefr-tone'
import { cn } from '@/lib/utils'
import type { Chunks } from '@/types/chunks'
import HighlightedSentence from '../acervo/chunks/highlighted-sentence'

interface ChunkDetailProps {
  chunkDetail: Chunks
}

const DEFAULT_LEVEL_BADGE =
  'border border-purple-500/30 bg-purple-500/12 text-purple-800 dark:border-violet-400/30 dark:bg-violet-500/20 dark:text-violet-200'

export default function ChunkDetail({ chunkDetail }: ChunkDetailProps) {
  const level = chunkDetail.cefrLevel
  const customTone = CEFR_TONE[level]

  return (
    <section className="border-border/90 bg-card relative w-full space-y-6 overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-7 dark:border-zinc-800/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-purple-500/12 blur-3xl dark:bg-violet-500/15"
      />

      <div className="relative flex flex-wrap items-center gap-2">
        <span className="border-border/80 bg-muted/70 text-muted-foreground rounded-full border px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
          {chunkDetail.type}
        </span>

        <span
          className={cn(
            'rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase',
            DEFAULT_LEVEL_BADGE,
            customTone
          )}
        >
          Nível {level}
        </span>
      </div>

      <div className="relative space-y-2.5">
        <h1 className="font-heading text-foreground text-3xl font-extrabold tracking-tight text-balance sm:text-4xl md:text-5xl">
          <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
            {chunkDetail.expression}
          </span>
        </h1>

        {chunkDetail.meaning.length ? (
          <p className="text-muted-foreground text-xs leading-relaxed whitespace-pre-wrap italic sm:text-sm">
            {chunkDetail.meaning.join('\n')}
          </p>
        ) : null}
      </div>

      {chunkDetail.exampleSentence ? (
        <section
          aria-label="Exemplos de uso"
          className="border-border/80 bg-muted/45 relative space-y-3 rounded-2xl border p-4 sm:p-5 dark:bg-zinc-900/55"
        >
          <div className="flex items-center gap-2 text-purple-700 dark:text-violet-300">
            <BookOpen aria-hidden="true" className="size-4 shrink-0" />
            <span className="text-[11px] font-bold tracking-wider uppercase">
              Exemplos em contexto
            </span>
          </div>

          <p className="text-sm leading-relaxed sm:text-base">
            <HighlightedSentence
              className="text-foreground font-medium"
              sentence={chunkDetail.exampleSentence}
            />
          </p>

          {chunkDetail.contextExamples?.length ? (
            <ul className="border-border/70 space-y-2 border-t pt-3">
              {chunkDetail.contextExamples.map((example) => (
                <li
                  className="text-muted-foreground text-sm leading-relaxed"
                  key={example}
                >
                  <HighlightedSentence
                    className="text-muted-foreground"
                    sentence={example}
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}
    </section>
  )
}
