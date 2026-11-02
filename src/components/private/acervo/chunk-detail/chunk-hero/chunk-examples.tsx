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
      <div className="flex flex-col gap-2">
        <HighlightedSentence
          className="font-heading text-md tracking-[0.44px] md:text-lg"
          mark="dark:bg-[#3B2282]/40 bg-[#E6DEFF]/40 dark:text-[#E6DEFF]"
          sentence={exampleSentence}
        />
        {contextExamples && contextExamples.length > 0 && (
          <ul>
            {contextExamples.map((example) => (
              <HighlightedSentence
                className="font-heading text-md tracking-[0.44px] md:text-lg"
                key={example}
                mark="dark:bg-[#3B2282]/40 bg-[#E6DEFF]/40 dark:text-[#E6DEFF]"
                sentence={example}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
