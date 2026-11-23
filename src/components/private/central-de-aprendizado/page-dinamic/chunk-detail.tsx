import { typeBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'
import type { Chunks } from '@/types/chunks'
import HighlightedSentence from '../../acervo/chunks/highlighted-sentence'

interface ChunkDetailProps {
  chunkDetail: Chunks
}

export default function ChunkDetail({ chunkDetail }: ChunkDetailProps) {
  return (
    <section className="w-full space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'rounded-full px-2 py-1 text-xs',
            typeBadgeStyles[chunkDetail.type as keyof typeof typeBadgeStyles] ??
              typeBadgeStyles.CHUNK
          )}
        >
          {chunkDetail.type}
        </span>
        <span className="text-muted-foreground text-xs">
          Nível CEFR {chunkDetail.cefrLevel}
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="font-heading text-heading-primary text-3xl font-bold tracking-tight text-balance uppercase md:text-5xl">
          {chunkDetail.expression}
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 italic dark:text-zinc-400">
          {chunkDetail.meaning.join(' | ')}
        </p>
      </div>

      {chunkDetail.exampleSentence ? (
        <div className="border-border space-y-3 border-l-2 pl-4">
          <h2 className="sr-only">Exemplos de uso</h2>

          <p className="text-description">
            <HighlightedSentence
              className="text-[#1C192A] dark:text-zinc-300"
              sentence={chunkDetail.exampleSentence}
              text="text-zinc-800 dark:text-zinc-100"
            />
          </p>

          {chunkDetail.contextExamples?.length ? (
            <ul className="space-y-2">
              {chunkDetail.contextExamples.map((example) => (
                <li className="text-description" key={example}>
                  <HighlightedSentence
                    className="text-[#1C192A] dark:text-zinc-300"
                    sentence={example}
                    text="text-zinc-800 dark:text-zinc-100"
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
