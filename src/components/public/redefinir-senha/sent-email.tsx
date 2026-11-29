import { CheckCircle2 } from 'lucide-react'
import type { UseFormReturn } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import type { ForgotPasswordFormData } from '@/schemas/auth/forgot-password-schema'

interface SentEmailProps {
  form: UseFormReturn<ForgotPasswordFormData>
  resetSentState: () => void
}

export default function SentEmail({ resetSentState, form }: SentEmailProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-6 text-center">
      <div className="flex size-18 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="size-12" />
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[#1c192a] dark:text-white">
            Verifique sua caixa de entrada
          </h2>
          <p className="text-sm text-[#6b6684] dark:text-[#cbd5e1]">
            Enviamos as instruções de recuperação <br /> para{' '}
            <strong className="text-foreground font-medium">
              {form.getValues('email') || 'endereço de e-mail'}
            </strong>
            . O link expira em 30 minutos.
          </p>
        </div>

        <Button
          className="w-full"
          onClick={resetSentState}
          type="button"
          variant="outline"
        >
          Tentar outro e-mail
        </Button>
      </div>
    </div>
  )
}
