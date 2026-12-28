import HighlightedSentence from '../../chunks/highlighted-sentence'

interface ContextExampleDraft {
  id: string
  text: string
}

interface ChunkExamplesProps {
  contextExamples: ContextExampleDraft[]
  isEditing: boolean
}

export default function ChunkExamples({
  contextExamples,
  isEditing,
}: ChunkExamplesProps) {
  const hasContext = contextExamples.length > 0 || isEditing

  return (
    <section
      aria-label="Frases de exemplo"
      className="grid grid-cols-1 gap-4 px-4 sm:gap-5"
    >
      {hasContext ? (
        <div>
          {contextExamples.length > 0 ? (
            <ul className="space-y-1">
              {contextExamples.map((example) => (
                <li key={example.id}>
                  <div>
                    <HighlightedSentence
                      className="text-muted-foreground text-sm leading-relaxed"
                      sentence={example.text}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">
              Nenhum exemplo de contexto ainda.
            </p>
          )}
        </div>
      ) : null}
    </section>
  )
}
