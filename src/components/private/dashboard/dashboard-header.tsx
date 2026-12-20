import { ArrowRight, Play, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

const whitespacePattern = /\s+/u

interface DashboardHeaderProps {
  selectedContext?: UserContext
  userName: string
}

export default function DashboardHeader({
  selectedContext,
  userName,
}: DashboardHeaderProps) {
  const firstName = userName.trim().split(whitespacePattern)[0] || 'aprendiz'

  const description = selectedContext
    ? `Trilha ativa em ${selectedContext.language.name} · ${selectedContext.title}`
    : 'Selecione um contexto no topo ou crie sua primeira trilha para começar.'

  return (
    <header className="to-background relative overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/12 via-violet-500/5 p-6 shadow-sm sm:p-8 dark:border-purple-400/20 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
      {/* Glow decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 size-56 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/15"
      />

      <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="min-w-0 space-y-3 sm:max-w-175">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-white/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-zinc-900/80 dark:text-violet-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-purple-600 dark:bg-violet-400" />
            </span>
            <span>Aprendizagem no seu ritmo</span>
          </div>

          <h1 className="font-heading text-foreground text-2xl leading-tight font-extrabold tracking-tight text-wrap whitespace-pre-wrap sm:text-3xl lg:text-4xl">
            Olá,{' '}
            <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent capitalize dark:from-purple-400 dark:to-violet-300">
              {firstName}
            </span>
            . Pronto(a) para destravar novas estruturas de frases?
          </h1>

          <p className="text-muted-foreground flex items-center gap-2 text-sm sm:text-base">
            <Sparkles
              aria-hidden="true"
              className="size-4 shrink-0 text-purple-600 dark:text-violet-400"
            />
            <span className="truncate">{description}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {selectedContext?.isActive ? (
            <Button
              className="h-11 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 font-semibold text-white shadow-md shadow-purple-600/25 transition hover:from-purple-700 hover:to-violet-700"
              render={<Link href="/central-de-aprendizado" />}
            >
              <Play aria-hidden="true" className="size-4 fill-current" />
              Praticar agora
            </Button>
          ) : null}

          <Button
            className="h-11 gap-2 rounded-xl border-purple-500/25 bg-white/80 px-5 font-semibold backdrop-blur-xs hover:bg-purple-500/10 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:bg-violet-500/15"
            render={<Link href="/contextos" />}
            variant="outline"
          >
            Meus contextos
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
