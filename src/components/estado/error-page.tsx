import { RotateCcw, TriangleAlert } from 'lucide-react'
import { Button } from '../ui/button'

interface ErrorPageProps {
  heading?: string
  onRetry?: () => void
  text?: string
}

export default function ErrorPage({ text, heading, onRetry }: ErrorPageProps) {
  return (
    <section className="flex min-h-[55vh] w-full items-center justify-center px-4 py-10 lg:min-h-[70vh]">
      <div
        className="border-destructive/30 bg-card relative w-full max-w-lg overflow-hidden rounded-3xl border p-6 text-center shadow-lg shadow-black/5 sm:p-8 dark:shadow-black/30"
        role="alert"
      >
        <div
          aria-hidden="true"
          className="bg-destructive/10 pointer-events-none absolute -top-16 left-1/2 size-44 -translate-x-1/2 rounded-full blur-3xl"
        />

        <div className="relative flex flex-col items-center gap-4">
          <div className="border-destructive/25 bg-destructive/10 text-destructive flex size-14 items-center justify-center rounded-2xl border">
            <TriangleAlert
              aria-hidden="true"
              className="size-7 shrink-0 sm:size-8"
            />
          </div>

          <div className="space-y-1.5">
            <span className="border-destructive/20 bg-destructive/10 text-destructive inline-flex rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wide uppercase">
              Falha na operação
            </span>
            <h2 className="text-foreground text-base font-bold tracking-tight sm:text-lg">
              {heading}
            </h2>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              {text || 'Verifique sua conexão ou tente novamente em instantes.'}
            </p>
          </div>

          {onRetry ? (
            <Button
              className="mt-1 h-10 gap-2 rounded-xl px-5 font-semibold"
              nativeButton={false}
              onClick={onRetry}
              size="sm"
              variant="destructive"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Tentar novamente
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
