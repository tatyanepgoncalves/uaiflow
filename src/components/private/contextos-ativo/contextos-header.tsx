import { Brain, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function ContextosHeader() {
  return (
    <section className="flex w-full flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full space-y-3 lg:max-w-180">
        <div className="border-primary/20 bg-primary/5 text-primary dark:bg-primary/10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide">
          <Brain aria-hidden="true" className="size-4" />
          Isolamento Sináptico <span aria-hidden="true">•</span> Retenção CEFR
        </div>

        <div className="space-y-1">
          <h1 className="text-foreground text-lg font-bold sm:text-xl">
            Contextos de Aprendizagem & Trilhas Ativas
          </h1>
          <p className="text-muted-foreground max-w-180 text-sm leading-relaxed sm:text-base">
            Seus contextos isolam vocabulário, gatilhos de comunicação e
            dialetos, evitando sobrecarga cognitiva e acelerando a consolidação
            da curva sináptica do algoritmo SM-2.
          </p>
        </div>
      </div>

      <Link
        className="bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary-hover inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium shadow-lg transition-colors"
        href="/contexto"
      >
        <Plus aria-hidden="true" className="size-4" />
        Criar Novo Contexto
        <Sparkles aria-hidden="true" className="size-4" />
      </Link>
    </section>
  )
}
