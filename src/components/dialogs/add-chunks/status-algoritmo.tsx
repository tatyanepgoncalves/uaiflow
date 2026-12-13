export default function StatusAlgoritmo() {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-purple-500/25 bg-purple-500/8 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-violet-400/25 dark:bg-violet-500/12">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="size-2 shrink-0 animate-pulse rounded-full bg-purple-600 dark:bg-violet-400"
        />
        <span className="text-muted-foreground text-xs leading-snug">
          <strong className="text-foreground font-semibold">
            Algoritmo SRS Ativo:
          </strong>{' '}
          Primeira repetição agendada automaticamente para 24h.
        </span>
      </div>
      <span className="w-fit shrink-0 rounded-full border border-purple-500/25 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-bold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/20 dark:text-violet-200">
        Estágio 1/5
      </span>
    </div>
  )
}
