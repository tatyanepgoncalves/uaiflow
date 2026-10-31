import { NotebookPen } from 'lucide-react'
import AcervoGenerateChunks from './acervo-generate-chunks'
import AcervoStats from './acervo-stats'

interface AcervoHeaderProps {
  languageId: string
  languageName: string
  totalChunks: number
  totalSentences: number
  userContextId: string
}

export default function AcervoHeader({
  languageName,
  languageId,
  totalSentences,
  totalChunks,
  userContextId,
}: AcervoHeaderProps) {
  return (
    <section className="flex w-full flex-col gap-6">
      <div className="flex flex-col md:items-center gap-6 md:flex-row md:justify-between">
        <div className="w-full space-y-4 md:w-fit">
          <div className="flex w-fit items-center gap-1 rounded-full bg-[#ebdcff] px-3 py-1 text-[#260059] dark:border dark:border-[#6E44FF]/30 dark:bg-[#241747] dark:text-[#cabeff] dark:shadow-md">
            <NotebookPen className="h-4 w-4 shrink-0 dark:text-[#6e44ff]" />
            <p className="font-semibold text-[11px] uppercase tracking-[0.55px]">
              Repositório neuro-otimizado
            </p>
          </div>

          <div>
            <h1 className="font-bold text-2xl tracking-[-0.6px]">
              Seu Acervo de Expressões & Frases
            </h1>
            <p className="text-sm">
              {totalSentences} frases originais produzidas e consolidadas no
              idioma <strong>{languageName}</strong>.
            </p>
          </div>
        </div>

        <AcervoStats
          totalChunks={totalChunks}
          totalSentences={totalSentences}
        />
      </div>

      <AcervoGenerateChunks
        languageId={languageId}
        userContextId={userContextId}
      />
    </section>
  )
}
