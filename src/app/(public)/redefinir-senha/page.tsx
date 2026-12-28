import { Suspense } from 'react'
import { ResetPasswordForm } from '@/components/public/redefinir-senha/reset-password-form'

export default function RedefinirSenha() {
  return (
    <div className="w-full max-w-md">
      <Suspense
        fallback={
          <div className="h-96 w-full animate-pulse rounded-2xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/70" />
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </div>
  )
}
