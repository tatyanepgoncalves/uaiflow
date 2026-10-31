import { TriangleAlert } from 'lucide-react'

interface ChunkErrorProps {
  expression: string
}

export default function ChunkError({ expression }: ChunkErrorProps) {
  return (
    <section className="flex h-screen nax-sm:min-h-screen w-full items-center justify-center lg:h-[70vh]">
      <div className="flex w-full max-w-137.5 flex-col items-center justify-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-center">
        <TriangleAlert className="h-10 w-10 shrink-0 animate-pulse text-destructive" />
        <p
          className="text-wrap text-destructive text-xs sm:text-sm"
          role="alert"
        >
          Não foi possível carregar as informações do chunk{' '}
          <strong className="text-zinc-900 uppercase dark:text-zinc-100">
            {' '}
            {expression}
          </strong>
          . Tente novamente em instantes.
        </p>
      </div>
    </section>
  )
}
