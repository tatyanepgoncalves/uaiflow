import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ParamsErrorProps {
  onRetry?: () => void
  text: string
  title: string
}

export default function ParamsError({
  onRetry,
  text,
  title,
}: ParamsErrorProps) {
  return (
    <div
      className="border-input bg-card text-muted-foreground flex w-full max-w-xl flex-col items-center gap-4 rounded-md border p-4 text-center text-sm"
      role="alert"
    >
      <div>
        <h2 className="text-heading-primary text-base font-semibold">
          {title ?? 'Não foi possível identificar suas sessão.'}
        </h2>
        <p>{text ?? 'Entre novamente para ver seus contextos.'}</p>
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
  )
}
