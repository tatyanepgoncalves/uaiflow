export default function ChunksLoading() {
  return (
    <div
      aria-busy="true"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="status"
    >
      <span className="sr-only">Carregando chunks...</span>
      {['a', 'b', 'c', 'd'].map((key) => (
        <div
          className="border-border/80 bg-card relative flex h-56 flex-col justify-between overflow-hidden rounded-2xl border p-5 motion-reduce:animate-none dark:border-zinc-800/80"
          key={key}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-purple-500/10 to-transparent motion-safe:animate-[shimmer_1.8s_infinite]"
          />
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="h-5 w-24 animate-pulse rounded-full bg-purple-500/15" />
              <div className="bg-muted h-5 w-10 animate-pulse rounded-md" />
            </div>
            <div className="bg-muted h-6 w-3/4 animate-pulse rounded-lg" />
            <div className="space-y-2 pt-1">
              <div className="bg-muted/80 h-3.5 w-full animate-pulse rounded" />
              <div className="bg-muted/70 h-3.5 w-5/6 animate-pulse rounded" />
            </div>
          </div>
          <div className="border-border/60 flex items-center justify-between border-t pt-3">
            <div className="bg-muted h-4 w-20 animate-pulse rounded" />
            <div className="h-7 w-16 animate-pulse rounded-full bg-purple-500/15" />
          </div>
        </div>
      ))}
    </div>
  )
}
