import { ArrowRight, Play, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

interface DashboardHeaderProps {
  selectedContext?: UserContext
}

export default function DashboardHeader({
  selectedContext,
}: DashboardHeaderProps) {
  const hasActiveContext = Boolean(selectedContext?.isActive)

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

          <h1 className="font-heading text-foreground text-2xl leading-tight font-extrabold tracking-tight text-wrap">
            Aprenda{' '}
            <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-violet-300">
              expressões reais para o seu dia a dia
            </span>
            : crie suas próprias frases, receba correção da IA e revise na hora
            certa.
          </h1>

          {hasActiveContext && selectedContext ? (
            <p className="text-muted-foreground flex items-center gap-2 text-sm sm:text-base">
              Praticando {selectedContext.language.name} ·{' '}
              {selectedContext.title}
            </p>
          ) : (
            <p className="text-muted-foreground text-sm sm:text-base">
              Em 1 minuto você define seu objetivo e já recebe suas primeiras
              expressões para praticar.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {hasActiveContext ? (
            <>
              <Button
                className="h-11 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 font-semibold text-white shadow-md shadow-purple-600/25 transition hover:from-purple-700 hover:to-violet-700"
                nativeButton={false}
                render={<Link href="/central-de-aprendizado?autogenerate=1" />}
              >
                <Play aria-hidden="true" className="size-4 fill-current" />
                Praticar agora
              </Button>

              <Button
                className="h-11 gap-2 rounded-xl border-purple-500/25 bg-white/80 px-5 font-semibold backdrop-blur-xs hover:bg-purple-500/10 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:bg-violet-500/15"
                nativeButton={false}
                render={<Link href="/contextos" />}
                variant="outline"
              >
                Minhas trilhas
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </>
          ) : (
            <Button
              className="h-11 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 font-semibold text-white shadow-md shadow-purple-600/25 transition hover:from-purple-700 hover:to-violet-700"
              nativeButton={false}
              render={<Link href="/contextos" />}
            >
              <Plus aria-hidden="true" className="size-4 shrink-0" />
              Criar minha primeira trilha
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
