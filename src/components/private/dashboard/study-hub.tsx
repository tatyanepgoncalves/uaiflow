import { ArrowRight, BookOpen, Plus } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'
import StudyContextCard from './study-context-card'

interface StudyHubProps {
  activeContexts: UserContext[]
  selectedContext?: UserContext
}

export default function StudyHub({
  activeContexts,
  selectedContext,
}: StudyHubProps) {
  let studyContent: ReactNode

  if (activeContexts.length > 0) {
    studyContent = (
      <div className="grid items-stretch gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {activeContexts.map((context) => (
          <StudyContextCard context={context} key={context.id} />
        ))}
      </div>
    )
  } else if (selectedContext) {
    studyContent = (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-primary/30 border-dashed bg-card px-6 py-10 text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <BookOpen aria-hidden="true" className="size-6" />
        </div>
        <h3 className="font-semibold text-foreground">
          Este contexto está em incubação
        </h3>
        <p className="mt-2 max-w-md text-muted-foreground text-sm">
          Ative{' '}
          <strong>
            “{selectedContext.language.name || selectedContext.title}”
          </strong>{' '}
          para começar começar uma prática e acompanhar sua meta diária.
        </p>
        <Link
          className="mt-5 inline-flex items-center gap-1 font-semibold text-primary text-sm hover:text-primary-hover"
          href="/contextos"
        >
          Ver meus contextos
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    )
  } else {
    studyContent = (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-primary/30 border-dashed bg-card px-6 py-10 text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <BookOpen aria-hidden="true" className="size-6" />
        </div>
        <h3 className="font-semibold text-foreground">
          Nenhum contexto ativo ainda
        </h3>
        <p className="mt-2 max-w-md text-muted-foreground text-sm">
          Crie seu primeiro contexto para organizar seus temas e metas de
          aprendizagem.
        </p>
        <Button
          className="mt-5 rounded-full"
          render={<Link href="/contexto" />}
        >
          <Plus aria-hidden="true" className="size-4" />
          Criar contexto
        </Button>
      </div>
    )
  }

  return (
    <section aria-labelledby="study-hub-title" className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            className="font-bold font-heading text-2xl text-foreground sm:text-3xl"
            id="study-hub-title"
          >
            {selectedContext
              ? 'Contexto selecionado'
              : 'Seus contextos de aprendizagem'}
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">
            {selectedContext
              ? 'As informações desta página acompanham o contexto escolhido no cabeçalho.'
              : 'Escolha um contexto no cabeçalho para iniciar sua próxima prática.'}
          </p>
        </div>
        {selectedContext?.isActive ? (
          <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary text-xs">
            {selectedContext.currentLevel} → {selectedContext.goalLevel}
          </span>
        ) : null}
      </div>

      {studyContent}
    </section>
  )
}
