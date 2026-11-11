export default function StatusAlgoritmo() {
  return (
    <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        <span className="font-medium text-[11px] text-emerald-700 dark:text-emerald-400">
          <strong>Algoritmo SRS Ativo:</strong> Primeira repetição agendada
          automaticamente para 24h.
        </span>
      </div>
      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-bold text-[10px] text-emerald-700 dark:text-emerald-300">
        Estágio 1/5
      </span>
    </div>
  )
}
