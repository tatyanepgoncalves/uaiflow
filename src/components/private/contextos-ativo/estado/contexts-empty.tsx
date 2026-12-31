import { BookOpen, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface ContextsEmptyProps {
  hasNoContexts: boolean
}

export default function ContextsEmpty({ hasNoContexts }: ContextsEmptyProps) {
  return (
    <section className="border-border/90 bg-card relative flex min-h-[55dvh] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl border border-dashed px-6 py-12 text-center dark:border-zinc-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 size-56 -translate-x-1/2 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <div
        aria-hidden="true"
        className="relative flex size-15 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/25"
      >
        <BookOpen className="size-7 shrink-0" />
        <Sparkles className="absolute -top-1.5 -right-1.5 size-4 text-violet-200" />
      </div>

      <div className="relative w-full max-w-md space-y-2">
        <h2 className="font-heading text-card-foreground text-xl font-extrabold tracking-tight text-balance sm:text-2xl">
          {hasNoContexts
            ? 'Crie sua primeira trilha de imersão'
            : 'Nenhum contexto encontrado'}
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
          {hasNoContexts
            ? 'Adicione um recorte de estudo por idioma, nível CEFR, área profissional e metas diárias.'
            : 'Altere a busca ou os filtros para encontrar outros contextos.'}
        </p>

        {hasNoContexts ? (
          <div className="pt-3">
            <Button
              className="h-11 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 font-semibold text-white shadow-sm shadow-purple-600/20 hover:from-purple-700 hover:to-violet-700"
              nativeButton={false}
              render={<Link href="/contexto" />}
            >
              <Plus aria-hidden="true" className="size-4 shrink-0" />
              <span>Criar meu primeiro contexto</span>
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
