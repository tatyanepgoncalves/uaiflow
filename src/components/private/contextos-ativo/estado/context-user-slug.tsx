import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"


interface ContextUserSlugProps {
  onRetry?: () => void
}

export default function ContextUserSlug({ onRetry }: ContextUserSlugProps) {
  return (
    <div
      className="flex flex-col w-full max-w-xl items-center gap-4 rounded-md border border-input bg-card p-4 text-center text-muted-foreground text-sm"
      role="alert"
    > 
      <div>
        <h2 className="font-semibold text-base text-heading-primary">
          Não foi possível identificar suas sessão.
        </h2>
        <p>Entre novamente para ver seus contextos.</p>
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
