import { BookOpen } from 'lucide-react'

export default function ListEmpty() {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center gap-3 p-4 text-center xl:h-[calc(100vh-26.3rem)]">
      <div className="bg-primary/10 text-primary flex size-20 items-center justify-center rounded-full">
        <BookOpen aria-hidden="true" className="size-10" />
      </div>

      <div className="space-y-1">
        <h2 className="text-lg font-semibold md:text-xl">
          Seu acervo está vazio
        </h2>
        <p className="text-muted-foreground max-w-md text-sm">
          Adicione ou gere seus primeiros chunks para começar a montar seu
          repertório de aprendizagem.
        </p>
      </div>
    </div>
  )
}
