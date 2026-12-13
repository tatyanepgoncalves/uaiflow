export default function LoadingUserContexts() {
  return (
    <div
      aria-label="Carregando idiomas"
      className="relative flex h-10 w-28 shrink-0 items-center gap-2 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100/90 px-2.5 sm:w-36 sm:px-3 dark:border-zinc-800/90 dark:bg-zinc-900/80"
      role="status"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-violet-500/15 to-transparent motion-safe:animate-[shimmer_1.8s_infinite] dark:via-purple-400/10"
      />

      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-full bg-violet-500/20 motion-safe:animate-pulse dark:bg-violet-400/15"
      />
      <span
        aria-hidden="true"
        className="h-3 w-12 rounded-md bg-zinc-300/80 motion-safe:animate-pulse sm:w-16 dark:bg-zinc-800"
      />
    </div>
  )
}
