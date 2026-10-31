import { BookOpen } from 'lucide-react'

export default function ListEmpty() {
  return (
    <div className='h-[80vh] xl:h-[calc(100vh-26.3rem)] gap-3 p-4 flex flex-col items-center justify-center text-center'>
      <div className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
        <BookOpen aria-hidden="true" className="size-10" />
      </div>

      <div className="space-y-1">
        <h2 className="font-semibold text-lg md:text-xl">Seu acervo está vazio</h2>
        <p className="max-w-md text-muted-foreground text-sm">
          Adicione ou gere seus primeiros chunks para começar a montar seu
          repertório de aprendizagem.
        </p>
      </div>
    </div>
  )
}
