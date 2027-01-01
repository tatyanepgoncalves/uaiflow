import { AlertTriangle } from 'lucide-react'
import type { UserContext } from '@/types/user-context'

interface MessageAlertProps {
  userContext?: UserContext
}

export default function MessageAlert({ userContext }: MessageAlertProps) {
  const totalChunks = (userContext?.language.totalChunks ?? 0).toLocaleString(
    'pt-BR'
  )
  const totalSentences = (
    userContext?.language.totalSentences ?? 0
  ).toLocaleString('pt-BR')

  return (
    <div className="w-full max-w-3xl min-w-0">
      <div className="flex flex-col items-start gap-3.5 sm:flex-row">
        <div className="border-destructive/30 bg-destructive/12 text-destructive flex size-10 shrink-0 items-center justify-center rounded-xl border sm:size-11">
          <AlertTriangle aria-hidden="true" className="size-5 sm:size-6" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-destructive/25 bg-destructive/10 text-destructive rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">
              Ação irreversível
            </span>
          </div>

          <h2 className="text-destructive font-heading text-base font-bold tracking-tight sm:text-lg">
            Zona de Perigo — Exclusão Definitiva de Conta
          </h2>

          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Ao confirmar a exclusão, todos os seus{' '}
            <strong className="text-foreground font-semibold tabular-nums">
              {totalChunks}
            </strong>{' '}
            blocos de frases consolidados e suas{' '}
            <strong className="text-foreground font-semibold tabular-nums">
              {totalSentences}
            </strong>{' '}
            frases criadas, métricas de retenção SRS e dados associados serão{' '}
            <strong className="text-destructive font-semibold">
              permanentemente removidos
            </strong>
            , respeitando o direito ao esquecimento previsto na LGPD. Essa ação
            não pode ser desfeita.
          </p>
        </div>
      </div>
    </div>
  )
}
