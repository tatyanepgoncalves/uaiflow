import { Sparkles } from 'lucide-react'
import type { UserContext } from '@/types/user-context'

interface MetaHeaderProps {
  selectedContext: UserContext | null
}

export default function MetaHeader({ selectedContext }: MetaHeaderProps) {
  return (
    <header className="border-border/80 bg-card flex flex-col gap-2 rounded-3xl border p-4 sm:p-5 dark:border-zinc-800/90">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
          <Sparkles aria-hidden="true" className="size-3 shrink-0" />
          <span className="max-w-52 truncate">
            {selectedContext?.title || 'Contexto ativo'}
          </span>
        </span>
      </div>

      <h1 className="font-heading text-card-foreground text-xl font-extrabold tracking-tight sm:text-2xl">
        Metas e{' '}
        <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
          desafios
        </span>
      </h1>

      <p className="text-muted-foreground text-xs leading-relaxed">
        Registre objetivos e dificuldades deste contexto para calibrar os
        próximos chunks.
      </p>
    </header>
  )
}
