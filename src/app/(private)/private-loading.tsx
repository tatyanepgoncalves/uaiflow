import { Sparkles } from 'lucide-react'

interface PrivateLoadingProps {
  description?: string
  title?: string
}

export function PrivateLoading({
  title = 'Carregando conteúdo',
  description = 'Organizando seus contextos e blocos de estudo...',
}: PrivateLoadingProps) {
  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="relative flex min-h-[calc(100dvh-10rem)] w-full flex-col items-center justify-center overflow-hidden rounded-3xl px-4 py-12"
    >
      {/* Brilho ambiente sutil (respeita light/dark sem pesar na transição) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_35%,rgba(139,92,246,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_45%_at_50%_35%,rgba(139,92,246,0.18),transparent_70%)]"
      />

      {/* Cartão compacto central */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border border-zinc-200/80 bg-white/80 px-8 py-9 text-center shadow-lg shadow-violet-950/5 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/70 dark:shadow-violet-950/20">
        {/* Emblema animado */}
        <div className="relative flex size-14 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-2 border-purple-500/15 border-t-violet-600 border-r-purple-500 dark:border-purple-400/15 dark:border-t-violet-400 dark:border-r-purple-400"
            style={{ animationDuration: '1.1s' }}
          />
          <div className="flex size-9 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-sm shadow-violet-600/30">
            <Sparkles aria-hidden="true" className="size-4 animate-pulse" />
          </div>
        </div>

        {/* Texto contextual */}
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-purple-700 uppercase dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-300">
            <span className="size-1.5 rounded-full bg-violet-500" />
            UAIFlow
          </span>
          <h2 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {title}
          </h2>
          <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {description}
          </p>
        </div>

        {/* Skeleton discreto sugerindo cards */}
        <div aria-hidden="true" className="w-full space-y-2.5 pt-1">
          <div className="h-2.5 w-3/4 animate-pulse rounded-full bg-zinc-200/90 dark:bg-zinc-800/90" />
          <div className="h-2.5 w-full animate-pulse rounded-full bg-zinc-200/70 [animation-delay:150ms] dark:bg-zinc-800/70" />
          <div className="h-2.5 w-5/6 animate-pulse rounded-full bg-zinc-200/50 [animation-delay:300ms] dark:bg-zinc-800/50" />
        </div>
      </div>
    </section>
  )
}
