import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

export default function ContextFooter({ context }: { context: UserContext }) {
  if (!context.isActive) {
    return (
      <p className="text-description-primary text-sm">Aguardando ativação</p>
    )
  }

  const total = context.language.totalChunks

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-description-primary text-sm tabular-nums">
        {total.toLocaleString('pt-BR')} {total === 1 ? 'chunk' : 'chunks'}
      </p>
      <Button
        className="h-10 rounded-full bg-(image:--gradient-brand) px-5 text-white hover:bg-(image:--gradient-brand-hover)"
        render={<Link href="/central-de-aprendizado" />}
      >
        Praticar
        <ArrowRight aria-hidden="true" className="ml-1.5 size-4" />
      </Button>
    </div>
  )
}
