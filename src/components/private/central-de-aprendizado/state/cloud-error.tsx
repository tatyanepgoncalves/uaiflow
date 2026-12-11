import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CloudErrorProps {
  onRetry?: () => void
}

export default function CloudError({ onRetry }: CloudErrorProps) {
  return (
    <section
      className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-4 p-4 text-center"
      role="alert"
    >
      <div className="max-w-md space-y-1">
        <h2 className="text-destructive text-base font-semibold">
          Não foi possível carregar seus chunks
        </h2>
        <p className="text-description-primary text-sm">
          Verifique sua conexão, se o contexto selecionado está ativo e tente
          novamente.
        </p>
      </div>

      {onRetry ? (
        <Button onClick={onRetry} size="sm" variant="ghost">
          <RotateCcw aria-hidden="true" className="mr-2 size-4" />
          Tentar novamente
        </Button>
      ) : null}
    </section>
  )
}
