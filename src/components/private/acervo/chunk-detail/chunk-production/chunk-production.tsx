interface ProductionSentence {
  createdAt?: string
  id: string
  nativeSuggestion?: string | null
  sentence?: string
  userInput?: string
}

interface ChunkProductionProps {
  sentences: ProductionSentence[] | null
}

export default function ChunkProduction({ sentences }: ChunkProductionProps) {
  const productionSentences = sentences ?? []

  return (
    <section className="flex w-full flex-col gap-6 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl text-zinc-900 dark:text-zinc-100">
          Frases criadas
        </h2>

        <p className="text-zinc-600 dark:text-zinc-400">
          <strong>{productionSentences.length}</strong> frases criadas
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4">
        {productionSentences.map((sentence) => (
          <div className="flex w-full justify-between gap-3" key={sentence.id}>
            <div>
              <p className="text-sm text-zinc-800 dark:text-zinc-200">
                {sentence.sentence || 'Frase sem texto'}
              </p>
              <small className="text-zinc-700 dark:text-zinc-300">
                {sentence.nativeSuggestion}
              </small>
            </div>

            <div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                criada em: {sentence.createdAt}
              </p>
            </div>
          </div>
        ))}
      </section>
    </section>
  )
}
