import { ArrowRight, Target } from 'lucide-react'
import Link from 'next/link'
import type { UserContext } from '@/types/user-context'

const whitespacePattern = /\s+/u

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
    ? `Contexto selecionado: ${selectedContext.title || selectedContext.title} · ${selectedContext.language.name}.`
    : 'Selecione um contexto no cabeçalho ou crie sua primeira trilha para começar. Uma trilha organizada ajuda você a manter o foco no que quer aprender.'

  return (
    <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-4xl space-y-4">
        <div className="border-primary/20 bg-primary/5 text-primary dark:bg-primary/10 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-500"
          />
          APRENDIZAGEM <span aria-hidden="true">•</span> NO SEU RITMO
        </div>
        <div className="space-y-2">
          <h1 className="font-heading text-foreground text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Olá, {firstName}. Vamos dar sequência à sua aprendizagem?
          </h1>
          <p className="text-muted-foreground max-w-3xl text-base leading-relaxed sm:text-lg">
            {contextDescription}
          </p>
        </div>
      </div>

      <section
        aria-label="Meta diária configurada"
        className="border-border bg-card w-full shrink-0 rounded-2xl border p-4 shadow-sm lg:max-w-80 dark:border-white/10"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
            <Target aria-hidden="true" className="text-primary size-4" />
            {selectedContext ? 'Meta diária do contexto' : 'Meta diária'}
          </p>
          {selectedContext?.isActive ? (
            <span className="text-primary font-semibold">
              {dailyGoal} {dailyGoal === 1 ? 'chunk' : 'chunks'}
            </span>
          ) : null}
        </div>
        <p className="text-muted-foreground mt-2 text-xs">{goalDescription}</p>
        <Link
          className="text-primary hover:text-primary-hover mt-4 inline-flex items-center gap-1 text-sm font-semibold transition-colors"
          href="/contextos"
        >
          Ver meus contextos
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
    </header>
  )
}
