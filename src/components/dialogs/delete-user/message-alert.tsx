import { AlertTriangle } from 'lucide-react'
import type { UserContext } from '@/types/user-context'

interface MessageAlertProps {
  userContext?: UserContext
}

export default function MessageAlert({ userContext }: MessageAlertProps) {
  return (
    <div className="w-full max-w-3xl">
      <div className="flex items-center gap-3">
        <div className="bg-destructive/20 text-destructive flex h-10 w-10 items-center justify-center rounded-md">
          <AlertTriangle className="h-6 w-6 shrink-0 animate-pulse" />
        </div>

        <div className="w-fit">
          <h2 className="text-destructive text-lg font-semibold">
            Zona de Perigo — Exclusão Definitiva de Conta
          </h2>
          <p className="text-description-secondary lg:text-md text-sm">
            Ao confirmar a exclusão, todos os seus{' '}
            <strong>{userContext?.language.totalChunks}</strong> consolidados,
            métricas de retenção SM-2 e gravações de áudio fonético serão{' '}
            <strong>permanentemente destruídos</strong> dos nossos clusters,
            respeitando integralmente o direito ao esquecimento previsto na
            LGPD. Essa ação é irreversível.
          </p>
        </div>
      </div>
    </div>
  )
}
