import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CloudErrorProps {
  /** Opcional: se o hook expuser um refetch, passe aqui para exibir o botão. */
  onRetry?: () => void
}

export default function CloudError({ onRetry }: CloudErrorProps) {
  return (
    <section
      className="flex min-h-[50dvh] w-full items-center justify-center p-4"
      role="alert"
    >
      <div className="border-destructive/30 bg-destructive/5 flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border p-6 text-center">
        <AlertTriangle aria-hidden className="text-destructive size-10" />

        <div className="space-y-1">
          <h2 className="text-heading-primary text-base font-semibold">
            Não foi possível carregar seus chunks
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
            variant="outline"
          >
            <RotateCcw className="mr-2 size-4" />
            Tentar novamente
          </Button>
        ) : null}
      </div>
    </section>
  )
}
