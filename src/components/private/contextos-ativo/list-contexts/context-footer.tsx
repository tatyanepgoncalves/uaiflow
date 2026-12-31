import { ArrowRight, Layers } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

export default function ContextFooter({ context }: { context: UserContext }) {
  if (!context.isActive) {
    return (
      <p className="text-muted-foreground text-xs font-medium">
        Aguardando ativação para liberar prática
      </p>
    )
  }

  const total = context.language.totalChunks

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-muted-foreground inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums sm:text-sm">
        <Layers
          aria-hidden="true"
          className="size-4 shrink-0 text-purple-600/80 dark:text-violet-400/80"
        />
        <span>
          {total.toLocaleString('pt-BR')} {total === 1 ? 'chunk' : 'chunks'}
        </span>
      </p>

      <Button
        className="h-10 gap-1.5 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:from-purple-700 hover:to-violet-700 hover:shadow-md hover:shadow-purple-600/20 sm:text-sm"
        nativeButton={false}
        render={<Link href="/central-de-aprendizado" />}
      >
        <span>Praticar</span>
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </div>
  )
}
