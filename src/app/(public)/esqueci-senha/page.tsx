'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import FormPassword from '@/components/public/redefinir-senha/form-password'
import HeaderPassword from '@/components/public/redefinir-senha/header-password'
import SentEmail from '@/components/public/redefinir-senha/sent-email'
import { useForgotPassword } from '@/hooks/public/use-forgot-password'
import { cn } from '@/lib/utils'

export default function EsqueciSenha() {
  const { emailSent, form, isPending, onSubmit, resetSentState } =
    useForgotPassword()

  return (
    <section className="flex min-h-screen w-full items-center justify-center">
      <div
        className={cn(
          'flex h-screen w-full max-w-md flex-col gap-8 p-4',
          emailSent ? 'gap-60' : 'justify-between'
        )}
      >
        <HeaderPassword />

        {emailSent ? (
          <SentEmail form={form} resetSentState={resetSentState} />
        ) : (
          <FormPassword form={form} isPending={isPending} onSubmit={onSubmit} />
        )}

        <div
          className={cn(
            'w-full flex-col items-center justify-center gap-2 text-center',
            emailSent ? 'hidden' : 'flex'
          )}
        >
          <p className="text-basse text-neutral-700">Lembrou sua senha?</p>
          <Link
            className="text-primary-700 flex items-center gap-2 text-sm font-medium"
            href="/"
          >
            <p>Voltar para o Login</p>
            <ChevronRight className="size-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  )
}
