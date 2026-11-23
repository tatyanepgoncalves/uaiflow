import { FlaskConical } from 'lucide-react'

export default function ContextStatus({ isActive }: { isActive: boolean }) {
  if (!isActive) {
    return (
      <p className="text-primary flex items-center gap-1 text-sm font-medium">
        <FlaskConical aria-hidden="true" className="size-4" />
        Em incubação
      </p>
    )
  }

  return (
    <p className="flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      Ativo
    </p>
  )
}
