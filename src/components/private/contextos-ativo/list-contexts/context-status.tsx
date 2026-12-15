import { FlaskConical } from 'lucide-react'

export default function ContextStatus({ isActive }: { isActive: boolean }) {
  if (!isActive) {
    return (
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
        <FlaskConical aria-hidden="true" className="size-3 shrink-0" />
        <span>Em incubação</span>
      </span>
    )
  }

  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
      />
      <span>Ativo</span>
    </span>
  )
}
