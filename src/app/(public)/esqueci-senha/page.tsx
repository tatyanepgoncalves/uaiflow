'use client'

import EmailSent from '@/components/public/auth/recovery/email-sent'
import ForgotPasswordForm from '@/components/public/auth/recovery/forgot-password-form'
import RecoveryShell from '@/components/public/auth/recovery/recovery-shell'
import { useForgotPassword } from '@/hooks/public/use-forgot-password'

export default function EsqueciSenha() {
  const { emailSent, form, isPending, onSubmit, resetSentState } =
    useForgotPassword()

  if (emailSent) {
    return (
      <RecoveryShell
        description="Confira sua caixa de entrada e siga as instruções para criar uma nova senha."
        helpContent="Verifique também a pasta de spam. Se o e-mail não chegar em alguns minutos, tente novamente."
        helpTitle="Não recebeu o e-mail?"
        title="Verifique sua caixa de entrada"
      >
        <EmailSent
          email={form.getValues('email')}
          onTryAnotherEmail={resetSentState}
        />
      </RecoveryShell>
    )
  }

  return (
    <RecoveryShell
      description="Não se preocupe! Digite o e-mail cadastrado na sua conta UAIFlow e enviaremos as instruções para criar uma nova senha."
      helpContent={
        <>
          Verifique sua pasta de spam ou contate nossa equipe de suporte pelo
          canal{' '}
          <a
            className="text-primary-800 dark:text-primary-300 underline underline-offset-4"
            href="mailto:tatygoncalves715@gmail.com"
          >
            tatygoncalves715@gmail.com
          </a>
          .
        </>
      }
      helpTitle="Problemas com o e-mail?"
      title="Recuperar senha"
    >
      <ForgotPasswordForm
        form={form}
        isPending={isPending}
        onSubmit={onSubmit}
      />
    </RecoveryShell>
  )
}
