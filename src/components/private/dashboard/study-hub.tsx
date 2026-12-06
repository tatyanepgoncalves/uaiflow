import { BookOpen, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'
import StudyContextCard from './study-context-card'

interface StudyHubProps {
  selectedContext?: UserContext
}

export default function StudyHub({ selectedContext }: StudyHubProps) {
  return (
    <section aria-labelledby="study-hub-title" className="min-w-0 space-y-4">
      <div className="space-y-1">
        <h2
          className="font-heading text-heading-primary text-xl font-bold sm:text-2xl"
          id="study-hub-title"
        >
          {selectedContext ? 'Contexto selecionado' : 'Seus contextos'}
        </h2>
        <p className="text-description-primary text-sm">
          {selectedContext
            ? 'Esta página acompanha o contexto escolhido no cabeçalho.'
            : 'Crie seu primeiro contexto para organizar temas e metas de aprendizagem.'}
        </p>
      </div>

      {selectedContext ? (
        <StudyContextCard context={selectedContext} />
      ) : (
        <div className="bg-card flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl px-6 py-10 text-center">
          <span className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 flex size-12 items-center justify-center rounded-2xl">
            <BookOpen aria-hidden="true" className="size-6" />
          </span>
          <p className="text-heading-primary font-semibold">
            Nenhum contexto ainda
          </p>
          <Button
            className="text-primary-foreground h-11 rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover)"
            render={<Link href="/contexto" />}
          >
            <Plus aria-hidden="true" className="size-4" />
            Criar contexto
          </Button>
        </div>
      )}
    </section>
  )
}
