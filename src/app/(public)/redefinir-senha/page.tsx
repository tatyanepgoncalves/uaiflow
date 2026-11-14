import { ResetPasswordForm } from "@/components/public/redefinir-senha/reset-password-form";
import { Suspense } from "react";


export default function RedefinirSenha() {
  return (
    <main className="flex h-[80vh] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-120">
        <Suspense
          fallback={
            <div className="p-8 text-center text-muted-foreground text-sm">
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
