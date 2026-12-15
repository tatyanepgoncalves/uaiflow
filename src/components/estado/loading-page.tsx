import { LoaderCircle, Sparkles } from 'lucide-react'

interface LoadingPageProps {
  text?: string
}

export default function LoadingPage({ text }: LoadingPageProps) {
  return (
    <section className="flex min-h-[55vh] w-full items-center justify-center px-4 py-10 lg:min-h-[70vh]">
      <div className="border-border/80 bg-card relative w-full max-w-md overflow-hidden rounded-3xl border p-7 text-center shadow-lg shadow-purple-950/5 sm:p-8 dark:border-violet-500/20 dark:shadow-purple-950/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 size-44 -translate-x-1/2 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
        />

        <div className="relative flex flex-col items-center gap-4">
          <div className="relative flex size-14 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/10 text-purple-600 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <LoaderCircle aria-hidden="true" className="size-7 animate-spin" />
            <Sparkles
              aria-hidden="true"
              className="text-primary absolute -top-1.5 -right-1.5 size-4 dark:text-violet-300"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-foreground text-xs font-semibold tracking-wider uppercase">
              UAIFlow
            </p>
            <p
              aria-live="polite"
              className="text-muted-foreground text-sm leading-relaxed sm:text-base"
            >
              {text}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="bg-muted h-1.5 w-36 overflow-hidden rounded-full"
          >
            <div className="h-full w-2/3 animate-pulse rounded-full bg-linear-to-r from-purple-600 to-violet-500" />
          </div>
        </div>
      </div>
    </section>
  )
}
