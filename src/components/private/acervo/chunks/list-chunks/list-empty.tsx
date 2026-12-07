import { BookOpen } from 'lucide-react'

export default function ListEmpty() {
  return (
    <div className="flex min-h-[40dvh] flex-col items-center justify-center gap-4 text-center">
      <span
        aria-hidden="true"
        className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 flex size-14 items-center justify-center rounded-2xl"
      >
        <BookOpen className="size-6" />
      </span>

      <div className="max-w-md space-y-1.5">
        <h2 className="font-heading text-heading-primary text-xl font-bold">
          Seu acervo está vazio
        </h2>
        <p className="text-description-primary text-sm">
          Use a ação acima para gerar ou adicionar seus primeiros chunks e
          começar a montar seu repertório.
        </p>
      </div>
    </div>
  )
}
