import { ArrowRight, Target } from 'lucide-react'
import Link from 'next/link'
import type { UserContext } from '@/types/user-context'

const whitespacePattern = /\s+/

interface DashboardHeaderProps {
  dailyGoal: number
  selectedContext?: UserContext
  userName: string
}

export default function DashboardHeader({
  dailyGoal,
  selectedContext,
  userName,
}: DashboardHeaderProps) {
  const firstName = userName.trim().split(whitespacePattern)[0] || 'aprendiz'
  let goalDescription = 'Selecione um contexto para consultar sua meta diária'

  if (selectedContext) {
    goalDescription = selectedContext.isActive
      ? 'Meta configurada para este contexto'
      : 'Este contexto está incubado e ainda não possui meta ativa'
  }

  const contextDescription = selectedContext
    ? `Contexto selecionado: ${selectedContext.title || selectedContext.name} · ${selectedContext.language.name}.`
    : 'Selecione um contexto no cabeçalho ou crie sua primeira trilha para começar. Uma trilha organizada ajuda você a manter o foco no que quer aprender.'

  return (
    <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-semibold text-primary text-xs tracking-wide dark:bg-primary/10">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-500"
          />
          APRENDIZAGEM <span aria-hidden="true">•</span> NO SEU RITMO
        </div>
        <div className="space-y-2">
          <h1 className="font-bold font-heading text-3xl text-foreground leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Olá, {firstName}. Vamos dar sequência à sua aprendizagem?
          </h1>
          <p className="max-w-3xl text-base text-muted-foreground leading-relaxed sm:text-lg">
            {contextDescription}
          </p>
        </div>
      </div>

      <section
        aria-label="Meta diária configurada"
        className="w-full shrink-0 rounded-2xl border border-border bg-card p-4 shadow-sm lg:max-w-80 dark:border-white/10"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-medium text-muted-foreground text-sm">
            <Target aria-hidden="true" className="size-4 text-primary" />
            {selectedContext ? 'Meta diária do contexto' : 'Meta diária'}
          </p>
          {selectedContext?.isActive ? (
            <span className="font-semibold text-primary">
              {dailyGoal} {dailyGoal === 1 ? 'chunk' : 'chunks'}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-muted-foreground text-xs">{goalDescription}</p>
        <Link
          className="mt-4 inline-flex items-center gap-1 font-semibold text-primary text-sm transition-colors hover:text-primary-hover"
          href="/contextos"
        >
          Ver meus contextos
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
    </header>
  )
}
