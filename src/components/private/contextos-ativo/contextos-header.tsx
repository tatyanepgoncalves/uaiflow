import { Brain, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function ContextosHeader() {
  return (
    <section className="flex w-full flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full space-y-3 lg:max-w-180">
        <nav
          aria-label="Navegação estrutural"
          className="flex items-center gap-2 text-muted-foreground text-sm"
        >
          <span>Aprendizagem</span>
          <span aria-hidden="true">›</span>
          <span className="font-medium text-foreground">Meus Contextos</span>
        </nav>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-semibold text-primary text-xs tracking-wide dark:bg-primary/10">
          <Brain aria-hidden="true" className="size-4" />
          ISOLAMENTO SINÁPTICO <span aria-hidden="true">•</span> RETENÇÃO CEFR
        </div>
        <div className="space-y-1">
          <h1 className="font-bold text-foreground text-lg sm:text-xl">
            Contextos de Aprendizagem & Trilhas Ativas
          </h1>
          <p className="max-w-180 text-muted-foreground text-sm leading-relaxed sm:text-base">
            Seus contextos isolam vocabulário, gatilhos de comunicação e
            dialetos, evitando sobrecarga cognitiva e acelerando a consolidação
            da curva sináptica do algoritmo SM-2.
          </p>
        </div>
      </div>

      <Link
        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground text-sm shadow-lg shadow-primary/20 transition-colors hover:bg-primary-hover"
        href="/contexto"
      >
        <Plus aria-hidden="true" className="size-4" />
        Criar Novo Contexto
        <Sparkles aria-hidden="true" className="size-4" />
      </Link>
    </section>
  )
}
