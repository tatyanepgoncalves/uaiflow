import { AlertTriangle, Trash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import type { UserContextResponse } from '@/types/types'

interface MessageAlertProps {
  handleDelete: () => void
  userContext: UserContextResponse
}

export default function MessageAlert({
  userContext,
  handleDelete,
}: MessageAlertProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-destructive/20 text-destructive">
          <AlertTriangle className="h-6 w-6 shrink-0 animate-pulse" />
        </div>

        <div className="w-fit">
          <h2 className="font-semibold text-destructive text-lg">
            Zona de Perigo — Exclusão Definitiva de Conta
          </h2>
          <p className="text-description-secondary text-sm lg:text-md">
            Ao confirmar a exclusão, todos os seus{' '}
            <strong>{userContext.totalChunksGeral}</strong> consolidados,
            métricas de retenção SM-2 e gravações de áudio fonético serão{' '}
            <strong>permanentemente destruídos</strong> dos nossos clusters,
            respeitando integralmente o direito ao esquecimento previsto na
            LGPD. Essa ação é irreversível.
          </p>
        </div>
      </div>

      <Separator />

      <div className="flex justify-end">
        <Button onClick={handleDelete} variant="destructive">
          <Trash />
          <p>Deletar Minha Conta Definitivamente</p>
        </Button>
      </div>
    </div>
  )
}
