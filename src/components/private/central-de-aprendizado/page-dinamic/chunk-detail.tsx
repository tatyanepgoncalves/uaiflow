import { typeBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'
import type { Chunks } from '@/types/chunks'
import HighlightedSentence from '../../acervo/chunks/highlighted-sentence'

interface ChunkDetailProps {
  chunkDetail: Chunks
}

export default function ChunkDetail({ chunkDetail }: ChunkDetailProps) {
  return (
    <section className="w-full space-y-4 rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'text-xs',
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

      <h1 className="font-bold font-heading text-3xl text-heading-primary tracking-tight md:text-4xl">
        {chunkDetail.expression}
      </h1>

      <div className="flex flex-row items-center gap-2">
        {chunkDetail.meaning.map((meaning) => (
          <p
            className="text-description text-xs leading-relaxed sm:text-md"
            key={meaning}
          >
            {meaning}{' '}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {chunkDetail.exampleSentence ? (
          <div className="flex w-full flex-col gap-2 rounded-2xl dark:border-white/5">
            <p className="text-description">
              <HighlightedSentence
                className="font-normal text-xs dark:text-zinc-300"
                mark="mx-1 border-b border-primary dark:border-border dark:text-zinc-300 font-medium"
                sentence={chunkDetail.exampleSentence}
              />
            </p>
            {chunkDetail.contextExamples?.length ? (
              <ul className="space-y-2">
                {chunkDetail.contextExamples.map((example) => (
                  <li className="text-description" key={example}>
                    <HighlightedSentence
                      className="font-normal text-xs dark:text-zinc-300"
                      mark="mx-1 border-b border-primary dark:border-border dark:text-zinc-300 font-medium"
                      sentence={example}
                    />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
