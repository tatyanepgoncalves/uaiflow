import { Button } from "@/components/ui/button"
import { AlertTriangle, RotateCcw } from "lucide-react"

interface ContextsErrorProps {
  onRetry?: () => void
}

export default function ContextsError({ onRetry }: ContextsErrorProps) {
  return (
     <section
      className="flex min-h-[50dvh] w-full items-center justify-center p-4"
      role="alert"
    >
      <div className="flex w-full max-w-xl flex-col items-center gap-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <AlertTriangle aria-hidden className="size-10 text-destructive" />

        <div className="space-y-1">
          <h2 className="font-semibold text-base text-heading-primary">
            Não foi possível carregar seus contextos de estudos de idioma.
          </h2>
          <p className="text-description text-sm">
            Verifique sua conexão e tente novamente.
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
