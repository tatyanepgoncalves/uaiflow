import { Button } from '@/components/ui/button'

interface ErrorObjectivesProps {
  onRetry: () => void
}

export default function ErrorObjectives({ onRetry }: ErrorObjectivesProps) {
  return (
    <div
      className="flex flex-col items-center gap-3 py-16 text-center"
      role="alert"
    >
      <p className="text-destructive text-sm font-medium">
        Não foi possível carregar os registros.
      </p>
      <Button nativeButton={false} onClick={onRetry} size="sm" variant="ghost">
        Tentar novamente
      </Button>
    </div>
  )
}
