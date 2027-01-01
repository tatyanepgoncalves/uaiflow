import { Compass, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface NewContextCardProps {
  href?: string
}

export default function NewContextCard({
  href = '/contexto',
}: NewContextCardProps) {
  return (
    <article className="border-border/90 bg-card/60 flex h-full min-h-64 w-full flex-col items-center justify-center gap-4 rounded-3xl border border-dashed p-6 text-center transition-colors hover:border-purple-500/40 hover:bg-purple-500/3 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
        <Compass aria-hidden="true" className="size-6" />
      </div>

      <div className="max-w-xs space-y-1.5">
        <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight">
          Descobrir ou Criar Novo Contexto
        </h3>
        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
          Adicione um novo recorte de estudo, idioma ou sotaque regional em
          poucos passos guiados.
        </p>
      </div>

      <Button
        className="h-10 cursor-pointer gap-1.5 rounded-full bg-linear-to-r from-purple-600 to-violet-600 px-5 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition-all hover:from-purple-700 hover:to-violet-700 sm:text-sm"
        nativeButton={false}
        render={<Link href={href} />}
      >
        <Plus aria-hidden="true" className="size-4 shrink-0" />
        <span>Iniciar Passo a Passo</span>
      </Button>
    </article>
  )
}
