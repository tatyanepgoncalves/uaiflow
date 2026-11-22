import { typeBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'
import type { Chunks } from '@/types/chunks'
import HighlightedSentence from '../../acervo/chunks/highlighted-sentence'

interface ChunkDetailProps {
  chunkDetail: Chunks
}

const markClass =
  'mx-1 border-b border-primary font-medium dark:border-border dark:text-zinc-300'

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
        {/* `sm:text-md` não existe no Tailwind; usamos text-base/text-lg. */}
        <p className="text-base text-zinc-600 leading-relaxed sm:text-lg dark:text-zinc-400">
          {chunkDetail.meaning.join(' • ')}
        </p>
      </div>

      {chunkDetail.exampleSentence ? (
        <div className="space-y-3 border-border border-l-2 pl-4">
          <h2 className="sr-only">Exemplos de uso</h2>

          <p className="text-description">
            <HighlightedSentence
              className="font-normal text-sm leading-relaxed sm:text-base dark:text-zinc-300"
              mark={markClass}
              sentence={chunkDetail.exampleSentence}
            />
          </p>

          {chunkDetail.contextExamples?.length ? (
            <ul className="space-y-2">
              {chunkDetail.contextExamples.map((example) => (
                <li className="text-description" key={example}>
                  <HighlightedSentence
                    className="font-normal text-sm leading-relaxed sm:text-base dark:text-zinc-300"
                    mark={markClass}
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