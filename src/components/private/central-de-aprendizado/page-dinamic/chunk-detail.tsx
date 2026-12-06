import { CEFR_TONE, CEFR_TONE_FALLBACK } from '@/lib/cefr-tone'
import { cn } from '@/lib/utils'
import type { Chunks } from '@/types/chunks'
import HighlightedSentence from '../../acervo/chunks/highlighted-sentence'

interface ChunkDetailProps {
  chunkDetail: Chunks
}

export default function ChunkDetail({ chunkDetail }: ChunkDetailProps) {
  const level = chunkDetail.cefrLevel

  return (
    <section className="w-full space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="bg-surface-container text-description-primary rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          {chunkDetail.type}
        </span>
        <span
          className={cn(
            'rounded-full px-3 py-1 text-xs font-semibold',
            CEFR_TONE[level] ?? CEFR_TONE_FALLBACK
          )}
        >
          Nível {level}
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="font-heading text-heading-primary text-3xl font-bold tracking-tight text-balance md:text-5xl">
          {chunkDetail.expression}
        </h1>
        <p className="text-description-primary text-sm leading-relaxed italic">
          {chunkDetail.meaning.join(' | ')}
        </p>
      </div>

      {chunkDetail.exampleSentence ? (
        <section
          aria-label="Exemplos de uso"
          className="bg-card space-y-3 rounded-2xl p-5"
        >
          <p>
            <HighlightedSentence
              className="text-description-primary"
              sentence={chunkDetail.exampleSentence}
              text="text-heading-primary"
            />
          </p>

          {chunkDetail.contextExamples?.length ? (
            <ul className="space-y-2">
              {chunkDetail.contextExamples.map((example) => (
                <li key={example}>
                  <HighlightedSentence
                    className="text-description-primary"
                    sentence={example}
                    text="text-heading-primary"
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
