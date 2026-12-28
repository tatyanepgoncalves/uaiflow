import { ShieldCheck } from 'lucide-react'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function HeaderContent() {
  return (
    <header className="border-border/90 bg-card relative flex flex-col gap-3 overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-6 lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800/90">
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20" />

      <section className="space-y-3">
        <div className="flex w-fit items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-[11px] font-bold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
          <ShieldCheck aria-hiden="true" className="size-3.5 shrink-0" />
          <span>Admin</span>
        </div>

        {/* TEXTOS */}
        <section className="w-full lg:max-w-120">
          <h1 className="font-heading text-card-foreground text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
            Gerenciar{' '}
            <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
              Idiomas & Sotaques
            </span>
          </h1>
          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Cadastre novos idiomas e vincule sotaques ou dialetos disponíveis
            para os alunos na criação de contextos.
          </p>
        </section>
      </section>

      <TabsList className="h-fit w-full min-w-max lg:max-w-80">
        <TabsTrigger value="idiomas">Idiomas</TabsTrigger>
        <TabsTrigger value="sotaques">Sotaques</TabsTrigger>
      </TabsList>
    </header>
  )
}
