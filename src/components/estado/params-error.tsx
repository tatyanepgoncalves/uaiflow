import { Compass, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ParamsErrorProps {
  description?: string
  heading?: string
  onRetry?: () => void
}

export default function ParamsError({
  onRetry,
  heading,
  description,
}: ParamsErrorProps) {
  return (
    <div className="flex min-h-[55vh] w-full items-center justify-center px-4 py-8">
      <div
        className="border-border/90 bg-card relative w-full max-w-lg overflow-hidden rounded-3xl border p-6 text-center shadow-md shadow-purple-950/5 sm:p-7 dark:border-violet-500/20"
        role="alert"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 right-0 size-36 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
        />

        <div className="relative flex flex-col items-center gap-3.5">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <Compass aria-hidden="true" className="size-6" />
          </div>

          <div className="space-y-1">
            <h2 className="text-foreground text-base font-bold tracking-tight sm:text-lg">
              {heading}
            </h2>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              {description}
            </p>
          </div>

          {onRetry ? (
            <Button
              className="mt-1 h-10 gap-2 rounded-xl border-purple-500/25 px-5 font-semibold hover:bg-purple-500/10 dark:hover:bg-violet-500/15"
              nativeButton={false}
              onClick={onRetry}
              size="sm"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Tentar novamente
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
