import { CheckCircle2, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RESET_LINK_VALIDITY_MINUTES } from './constants'

interface EmailSentProps {
  email: string
  onTryAnotherEmail: () => void
}

export default function EmailSent({
  email,
  onTryAnotherEmail,
}: EmailSentProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center" role="status">
      <div className="relative flex size-14 items-center justify-center rounded-full border border-violet-500/25 bg-linear-to-br from-purple-500/15 to-violet-500/20 text-violet-600 dark:text-violet-300">
        <CheckCircle2 aria-hidden="true" className="size-7" />
      </div>

      <div className="space-y-1">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Verifique sua caixa de entrada
        </h2>
        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          Enviamos as instruções para{' '}
          <strong className="font-semibold break-all text-purple-700 dark:text-purple-300">
            {email || 'o seu e-mail'}
          </strong>
          . O link expira em {RESET_LINK_VALIDITY_MINUTES} minutos.
        </p>
      </div>

      <Button
        className="h-10 w-full cursor-pointer gap-2 rounded-xl border border-zinc-200/80 text-zinc-700 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-700 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-violet-300"
        nativeButton={false}
        onClick={onTryAnotherEmail}
        type="button"
        variant="ghost"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        Tentar outro e-mail
      </Button>
    </div>
  )
}
