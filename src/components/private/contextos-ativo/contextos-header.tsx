import { Brain, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function ContextosHeader() {
  return (
    <header className="to-background relative overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/12 via-violet-500/5 p-6 shadow-sm sm:p-7 dark:border-purple-400/20 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/20"
      />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl min-w-0 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-white/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-zinc-900/80 dark:text-violet-300">
            <Brain aria-hidden="true" className="size-3.5 shrink-0" />
            <span>Isolamento sináptico • Retenção CEFR</span>
          </span>

          <h1 className="font-heading text-foreground text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Contextos de{' '}
            <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-violet-300">
              aprendizagem
            </span>
          </h1>

          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
            Cada contexto isola vocabulário, gatilhos de comunicação e dialetos,
            evitando sobrecarga cognitiva e acelerando a consolidação no
            algoritmo de repetição espaçada.
          </p>
        </div>

        <Button
          className="h-11 w-full shrink-0 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 font-semibold text-white shadow-md shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 sm:w-auto"
          nativeButton={false}
          render={<Link href="/contexto" />}
        >
          <Plus aria-hidden="true" className="size-4 shrink-0" />
          <span>Criar novo contexto</span>
        </Button>
      </div>
    </header>
  )
}
