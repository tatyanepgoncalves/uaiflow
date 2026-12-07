import { NotebookPen } from 'lucide-react'
import AcervoStats from './acervo-stats'

interface AcervoHeaderProps {
  languageName: string
  totalChunks: number
  totalSentences: number
}

export default function AcervoHeader({
  languageName,
  totalChunks,
  totalSentences,
}: AcervoHeaderProps) {
  return (
    <header className="space-y-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <span className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
            <NotebookPen aria-hidden="true" className="size-3" />
            Repositório neuro-otimizado
          </span>
          <h1 className="font-heading text-heading-primary text-2xl font-bold tracking-tight sm:text-3xl">
            Seu acervo de expressões e frases
          </h1>
          <p className="text-description-primary text-sm sm:text-base">
            Frases originais produzidas e consolidadas em{' '}
            <strong className="text-heading-primary font-semibold">
              {languageName}
            </strong>
            .
          </p>
        </div>

        <AcervoStats
          totalChunks={totalChunks}
          totalSentences={totalSentences}
        />
      </div>
    </header>
  )
}
