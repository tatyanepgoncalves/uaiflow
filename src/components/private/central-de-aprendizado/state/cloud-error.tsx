import { AlertTriangle } from 'lucide-react'

export default function CloudError() {
  return (
    <section className="flex h-screen max-h-[70vh] items-center justify-center p-4 md:min-h-[60vh] lg:max-h-[82vh]">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-5 text-center">
        <AlertTriangle className="size-10 animate-pulse text-destructive" />

        <p className="text-wrap text-description text-sm">
          Não foi possível carregar seus chunks.{' '}
          <br className="hidden min-[321px]:block" />
          Tente novamente.
        </p>
      </div>
    </section>
  )
}
