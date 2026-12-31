import { Pen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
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
        <div className="min-w-0 space-y-0.5">
          <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
            Informações Pessoais & Cadastro
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Dados de identidade sincronizados com seu grafo cognitivo.
          </p>
        </div>

        <Button
          className="w-full shrink-0 gap-2 rounded-xl font-semibold sm:w-auto sm:px-4"
          nativeButton={true}
          onClick={handleFormActive}
          type="button"
          variant="ghost"
        >
          <Pen aria-hidden="true" className="size-4 shrink-0" />
          <span>Atualizar</span>
        </Button>
      </div>

      <Separator />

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
