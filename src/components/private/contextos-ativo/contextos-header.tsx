import { Brain, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function ContextosHeader() {
  return (
    <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl space-y-3">
        <span className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
          <Brain aria-hidden="true" className="size-3.5" />
          Isolamento sináptico • Retenção CEFR
        </span>
        <h1 className="font-heading text-heading-primary text-2xl font-bold tracking-tight sm:text-3xl">
          Contextos de aprendizagem
        </h1>
        <p className="text-description-primary text-sm leading-relaxed sm:text-base">
          Cada contexto isola vocabulário, gatilhos de comunicação e dialetos,
          evitando sobrecarga cognitiva e acelerando a consolidação no algoritmo
          SM-2.
        </p>
      </div>

      <Button
        className="h-11 shrink-0 rounded-full bg-(image:--gradient-brand) px-6 text-white hover:bg-(image:--gradient-brand-hover)"
        render={<Link href="/contexto" />}
      >
        <Plus aria-hidden="true" className="mr-2 size-4" />
        Criar novo contexto
      </Button>
    </header>
  )
}
