import { NotebookPen, Sparkles } from 'lucide-react'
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
    <header className="to-background relative overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/12 via-violet-500/5 p-6 shadow-sm sm:p-7 dark:border-purple-400/20 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/20"
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-white/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-zinc-900/80 dark:text-violet-300">
            <NotebookPen aria-hidden="true" className="size-3.5" />
            <span>Repositório neuro-otimizado</span>
          </span>

          <h1 className="font-heading text-foreground text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Seu acervo de{' '}
            <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-violet-300">
              expressões e frases
            </span>
          </h1>

          <p className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm sm:text-base">
            <Sparkles
              aria-hidden="true"
              className="size-4 shrink-0 text-purple-600 dark:text-violet-400"
            />
            <span>Frases originais produzidas e consolidadas em</span>
            <strong className="text-foreground font-semibold">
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
