import { FlaskConical } from 'lucide-react'

export default function ContextStatus({ isActive }: { isActive: boolean }) {
  if (!isActive) {
    return (
      <p className="text-warning-foreground dark:text-warning flex items-center gap-1 text-sm font-medium">
        <FlaskConical aria-hidden="true" className="size-4" />
        Em incubação
      </p>
    )
  }

  return (
    <p className="text-success-foreground dark:text-success flex items-center gap-1.5 text-sm font-medium">
      <span aria-hidden="true" className="bg-success size-1.5 rounded-full" />
      Ativo
    </p>
  )
}
