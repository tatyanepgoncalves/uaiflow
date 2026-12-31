import { BookOpen, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'
import StudyContextCard from './study-context-card'

interface StudyHubProps {
  selectedContext?: UserContext
}

export default function StudyHub({ selectedContext }: StudyHubProps) {
  return (
    <section
      aria-labelledby="study-hub-title"
      className="w-full min-w-0 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h2
            className="font-heading text-foreground text-lg font-bold tracking-tight sm:text-xl"
            id="study-hub-title"
          >
            {selectedContext ? 'Trilha em foco' : 'As suas trilhas'}
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm">
            {selectedContext
              ? 'Sincronizada com o idioma ativo no topo.'
              : 'Crie a sua primeira trilha para definir temas e ritmo diário.'}
          </p>
        </div>

        {selectedContext ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-2.5 py-1 text-[11px] font-semibold text-purple-700 dark:bg-violet-500/15 dark:text-violet-300">
            <Sparkles aria-hidden="true" className="size-3" />
            Trilha ativa
          </span>
        ) : null}
      </div>

      {selectedContext ? (
        <StudyContextCard context={selectedContext} />
      ) : (
        <div className="border-border bg-card flex min-h-56 w-full flex-col items-center justify-center gap-4 rounded-3xl border border-dashed px-6 py-10 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/20">
            <BookOpen aria-hidden="true" className="size-6" />
          </span>
          <div className="space-y-1">
            <p className="text-card-foreground font-bold">
              Nenhuma trilha selecionada
            </p>
            <p className="text-muted-foreground max-w-sm text-xs sm:text-sm">
              Escolha um idioma, o seu nível atual e o objetivo para começar a
              praticar.
            </p>
          </div>
          <Button
            className="h-11 rounded-xl bg-purple-600 px-5 text-white hover:bg-purple-700"
            nativeButton={false}
            render={<Link href="/contextos" />}
          >
            <Plus aria-hidden="true" className="size-4 shrink-0" />
            Criar primeira trilha
          </Button>
        </div>
      )}
    </section>
  )
}
