import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

export default function ContextFooter({ context }: { context: UserContext }) {
  if (!context.isActive) {
    return (
      <footer className="mt-auto pt-5">
        <span className="border-primary/20 bg-primary/5 text-primary inline-flex rounded-full border px-3 py-1 text-xs font-medium">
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
      <span className="border-border text-muted-foreground inline-flex shrink-0 items-center gap-1 rounded-md border px-3 text-sm font-medium dark:border-white/10">
        {context.language.totalChunks} Chunks
      </span>
    </footer>
  )
}
