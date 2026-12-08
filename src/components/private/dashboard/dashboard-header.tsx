import { ArrowRight } from 'lucide-react'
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
    ? `Contexto selecionado: ${selectedContext.title} · ${selectedContext.language.name}.`
    : 'Selecione um contexto no cabeçalho ou crie sua primeira trilha para começar.'

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <span className="bg-success/10 text-success-foreground dark:text-success inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold">
          Aprendizagem no seu ritmo
        </span>
        <h1 className="font-heading text-heading-primary text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl">
          Olá, <span className="capitalize">{firstName}</span>. Vamos dar
          sequência?
        </h1>
        <p className="text-description-primary max-w-2xl text-sm sm:text-base">
          {description}
        </p>
      </div>

      <Button
        className="h-11 shrink-0 rounded-full bg-(image:--gradient-brand) px-6 text-white hover:bg-(image:--gradient-brand-hover)"
        render={<Link href="/contextos" />}
        variant="ghost"
      >
        Meus contextos
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </header>
  )
}
