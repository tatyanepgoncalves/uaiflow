import { RotateCcw, TriangleAlert } from 'lucide-react'
import { Button } from '../ui/button'

interface ErrorPageProps {
  onRetry?: () => void
  text: string
}

export default function ErrorPage({ text, onRetry }: ErrorPageProps) {
  return (
    <section className="flex h-screen w-full items-center justify-center max-sm:min-h-screen lg:h-[70vh]">
      <div className="border-destructive/30 bg-destructive/5 flex w-full max-w-xl flex-col items-center justify-center gap-3 rounded-2xl border p-5 text-center">
        <TriangleAlert className="text-destructive size-10 shrink-0 animate-pulse md:size-15" />

        <div role="alert">
          <h2 className="text-destructive text-sm">
            {text || 'Não foi possível carregar seu acervo.'}
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Tente novamente em instantes.
          </p>
        </div>

        {onRetry ? (
          <Button
            className="rounded-full"
            onClick={onRetry}
            size="sm"
            variant="destructive"
          >
            <RotateCcw className="mr-2 size-4" />
            Tentar novamente
          </Button>
        ) : null}
      </div>
    </section>
  )
}
