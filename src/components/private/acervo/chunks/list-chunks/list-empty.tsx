import { BookOpen, Sparkles } from 'lucide-react'

export default function ListEmpty() {
  return (
    <div className="border-border/90 bg-card relative flex min-h-[38dvh] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border border-dashed px-6 py-12 text-center dark:border-zinc-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 size-52 -translate-x-1/2 rounded-full bg-purple-500/12 blur-3xl dark:bg-violet-500/15"
      />

      <span
        aria-hidden="true"
        className="relative flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/20"
      >
        <BookOpen className="size-6" />
        <Sparkles className="absolute -top-1 -right-1 size-4 text-violet-200" />
      </span>

      <div className="relative max-w-md space-y-1.5">
        <h2 className="font-heading text-card-foreground text-xl font-bold tracking-tight">
          Seu acervo está vazio
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Use a ação acima para gerar ou adicionar seus primeiros blocos de
          frases e começar a montar seu repertório.
        </p>
      </div>
    </div>
  )
}
