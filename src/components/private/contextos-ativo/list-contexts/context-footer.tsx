import { ArrowRight, CirclePlay } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

export default function ContextFooter({ context }: { context: UserContext }) {
  if (!context.isActive) {
    return (
      <footer className="mt-auto pt-5">
        <span className="inline-flex rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-medium text-primary text-xs">
          Aguardando ativação
        </span>
      </footer>
    )
  }

  return (
    <footer className="mt-auto flex gap-2 pt-5">
      <Button
        className="min-w-0 flex-1 rounded-xl"
        render={<Link href="/central-de-aprendizado" />}
      >
        Praticar agora
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-border px-3 font-medium text-muted-foreground text-sm dark:border-white/10">
        <CirclePlay aria-hidden="true" className="size-4" />
        {context.language.totalChunks}
      </span>
    </footer>
  )
}
