import { LoaderCircle } from 'lucide-react'

interface ChunkLoadingProps {
  expression: string
}

export default function ChunkLoading({ expression }: ChunkLoadingProps) {
  return (
    <section className="flex h-screen nax-sm:min-h-screen w-full items-center justify-center lg:h-[70vh]">
      <div className="flex w-full max-w-md items-center justify-center gap-3">
        <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground" />
        <p
          aria-live="polite"
          className="animate-pulse py-16 text-center text-muted-foreground text-sm"
        >
          Carregando chunk{' '}
          <strong className="text-zinc-900 uppercase dark:text-zinc-100">
            {expression}
          </strong>
          ...
        </p>
      </div>
    </section>
  )
}
