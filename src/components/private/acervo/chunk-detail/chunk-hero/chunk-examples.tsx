import { cn } from '@/lib/utils'
import HighlightedSentence from '../../chunks/highlighted-sentence'

interface ChunkExamplesProps {
  contextExamples: string[] | null
  exampleSentence: string
}

export default function ChunkExamples({
  exampleSentence,
  contextExamples,
}: ChunkExamplesProps) {
  return (
    <section className="space-y-2">
      <h2 className="font-semibold text-2xl">Frases de exemplos</h2>
      <div
        className={cn(
          'grid gap-4',
          contextExamples?.length ? 'md:grid-cols-2' : 'grid-cols-1'
        )}
      >
        <div className="space-y-2">
          <h3 className="font-medium text-muted-foreground text-sm">
            Exemplo principal
          </h3>
          <HighlightedSentence
            className="font-heading text-md tracking-[0.44px] md:text-lg"
            mark="dark:bg-[#3B2282]/40 bg-[#E6DEFF]/40 dark:text-[#E6DEFF]"
            sentence={exampleSentence}
          />
        </div>

        {contextExamples && contextExamples.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium text-muted-foreground text-sm">
              Exemplos de contexto
            </h3>
            <ul className="space-y-2">
              {contextExamples.map((example) => (
                <li key={example}>
                  <HighlightedSentence
                    className="font-heading text-md tracking-[0.44px] md:text-lg"
                    mark="dark:bg-[#3B2282]/40 bg-[#E6DEFF]/40 dark:text-[#E6DEFF]"
                    sentence={example}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
