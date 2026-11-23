import { BookOpen } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface ContextsEmptyProps {
  hasNoContexts: boolean
}

export default function ContextsEmpty({ hasNoContexts }: ContextsEmptyProps) {
  return (
    <section
      className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-6 p-4 text-center"
      // className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-primary/30 border-dashed bg-card px-6 py-10 text-center"
    >
      <div
        aria-hidden="true"
        className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl"
      >
        <BookOpen className="size-6 shrink-0" />
      </div>

      <div className="w-full max-w-md space-y-1.5">
        <h2 className="text-heading-primary text-xl font-bold text-balance">
          {hasNoContexts
            ? 'Descubra ou crie um contexto'
            : 'Nenhum contexto encontrado'}
        </h2>
        <p className="text-muted-foreground text-sm text-pretty">
          {hasNoContexts
            ? 'Adicione um recorte de estudo por idioma, tema ou situação para organizar sua aprendizagem.'
            : 'Altere a busca ou os filtros para encontrar outros contextos.'}
        </p>

        <div>
          {hasNoContexts ? (
            <Button
              className="mt-5 rounded-full"
              render={<Link href="/contexto" />}
            >
              Criar meu primeiro contexto
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
