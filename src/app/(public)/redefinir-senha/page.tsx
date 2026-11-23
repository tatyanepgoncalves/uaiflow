import { Suspense } from 'react'
import { ResetPasswordForm } from '@/components/public/redefinir-senha/reset-password-form'

export default function RedefinirSenha() {
  return (
    <main className="bg-background flex h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-120">
        <Suspense
          fallback={
            <div className="text-muted-foreground p-8 text-center text-sm">
              Carregando formulário...
            </div>
          }
        >
          <ResetPasswordForm />
        </Suspense>
      </div>
    </main>
  )
}
