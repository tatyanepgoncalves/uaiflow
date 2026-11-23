import { LoaderCircle } from 'lucide-react'

export default function AcervoLoading() {
  return (
    <section className="nax-sm:min-h-screen flex h-screen w-full items-center justify-center lg:h-[70vh]">
      <div className="flex w-full max-w-md items-center justify-center gap-3">
        <LoaderCircle className="text-muted-foreground h-4 w-4 animate-spin" />
        <p
          aria-live="polite"
          className="text-muted-foreground animate-pulse py-16 text-center text-sm"
        >
          Carregando seu acervo de aprendizagem...
        </p>
      </div>
    </section>
  )
}
