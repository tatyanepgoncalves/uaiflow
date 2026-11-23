import { LoaderCircle } from 'lucide-react'

interface ChunkLoadingProps {
  expression: string
}

export default function ChunkLoading({ expression }: ChunkLoadingProps) {
  return (
    <section className="flex h-screen w-full items-center justify-center max-sm:min-h-screen lg:h-[70vh]">
      <div className="flex w-full max-w-md items-center justify-center gap-3">
        <LoaderCircle className="text-muted-foreground h-4 w-4 animate-spin" />
        <p
          aria-live="polite"
          className="text-muted-foreground animate-pulse py-16 text-center text-sm"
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
