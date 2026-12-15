import { IdCard, Pen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import FormatText from '@/lib/format-text'
import type { User } from '@/types/user'

interface DataContentProps {
  handleFormActive: () => void
  user: User | null
}

export default function DataContent({
  handleFormActive,
  user,
}: DataContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <IdCard aria-hidden="true" className="size-5" />
          </div>

          <div className="min-w-0 space-y-0.5">
            <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
              Informações Pessoais & Cadastro
            </h2>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Dados de identidade sincronizados com seu grafo cognitivo.
            </p>
          </div>
        </div>

        <Button
          className="h-10 w-full shrink-0 gap-2 rounded-xl border-purple-500/25 px-4 font-semibold hover:bg-purple-500/10 sm:w-auto dark:border-violet-400/25 dark:hover:bg-violet-500/15"
          onClick={handleFormActive}
          type="button"
          variant="outline"
        >
          <Pen aria-hidden="true" className="size-4 shrink-0" />
          <span>Atualizar</span>
        </Button>
      </div>

      <section className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
            Nome
          </p>
          <p className="text-card-foreground truncate text-sm font-semibold">
            {user?.name || '—'}
          </p>
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
            Email
          </p>
          <p className="text-card-foreground truncate text-sm font-semibold">
            {user?.email || '—'}
          </p>
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
            Profissão
          </p>
          <FormatText
            className="text-card-foreground text-sm font-semibold wrap-break-word"
            text={user?.professionArea ?? ''}
          />
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
            Idioma nativo
          </p>
          <p className="text-card-foreground truncate text-sm font-semibold">
            {user?.nativeLanguage || '—'}
          </p>
        </div>
      </section>
    </div>
  )
}
