import { FlaskConical } from 'lucide-react'

export default function ContextStatus({ isActive }: { isActive: boolean }) {
  if (!isActive) {
    return (
      <p className="flex items-center gap-1 font-medium text-primary text-sm">
        <FlaskConical aria-hidden="true" className="size-4" />
        Em incubação
      </p>
    )
  }

  return (
    <p className="flex items-center gap-1 font-medium text-emerald-600 text-sm dark:text-emerald-400">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      Ativo
    </p>
  )
}
