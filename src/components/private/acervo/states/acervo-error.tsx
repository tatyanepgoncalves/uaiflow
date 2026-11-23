import { TriangleAlert } from 'lucide-react'

export default function AcervoError() {
  return (
    <section className="flex h-screen w-full items-center justify-center max-sm:min-h-screen lg:h-[70vh]">
      <div className="border-destructive/30 bg-destructive/5 flex w-full max-w-md flex-col items-center justify-center gap-3 rounded-2xl border p-5 text-center">
        <TriangleAlert className="text-destructive h-10 w-10 shrink-0 animate-pulse" />
        <p className="text-destructive text-xs sm:text-sm" role="alert">
          Não foi possível carregar seu acervo.{' '}
          <br className="hidden min-[321px]:block" /> Tente novamente em
          instantes.
        </p>
      </div>
    </section>
  )
}
