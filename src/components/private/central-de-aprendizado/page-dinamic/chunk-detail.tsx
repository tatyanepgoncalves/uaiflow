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
            'text-xs px-2 py-1 rounded-full',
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
        <h1 className="text-balance uppercase font-bold font-heading text-3xl text-heading-primary tracking-tight md:text-5xl">
          {chunkDetail.expression}
        </h1>
        <p className="text-sm text-zinc-600 leading-relaxed italic dark:text-zinc-400">
          {chunkDetail.meaning.join(' | ')}
        </p>
      </div>

      {chunkDetail.exampleSentence ? (
        <div className="space-y-3 border-border border-l-2 pl-4">
          <h2 className="sr-only">Exemplos de uso</h2>

          <p className="text-description">
            <HighlightedSentence
              className="dark:text-zinc-300 text-[#1C192A]"
              text="text-zinc-800 dark:text-zinc-100"
              sentence={chunkDetail.exampleSentence}
            />
          </p>

          {chunkDetail.contextExamples?.length ? (
            <ul className="space-y-2">
              {chunkDetail.contextExamples.map((example) => (
                <li className="text-description" key={example}>
                  <HighlightedSentence
                    className="dark:text-zinc-300 text-[#1C192A]"
                    text="text-zinc-800 dark:text-zinc-100"
                    sentence={example}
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