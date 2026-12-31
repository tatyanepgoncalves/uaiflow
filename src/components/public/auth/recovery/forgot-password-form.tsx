'use client'

import { Clock3, Loader2, Mail, SendHorizonal } from 'lucide-react'
import type { UseFormReturn } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { ForgotPasswordFormData } from '@/schemas/auth/forgot-password-schema'
import { RESET_LINK_VALIDITY_MINUTES } from './constants'

interface ForgotPasswordFormProps {
  form: UseFormReturn<ForgotPasswordFormData>
  isPending: boolean
  onSubmit: (data: ForgotPasswordFormData) => void
}

export default function ForgotPasswordForm({
  form,
  isPending,
  onSubmit,
}: ForgotPasswordFormProps) {
  const error = form.formState.errors.email

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="group/field space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="email">E-mail cadastrado</Label>
          <span className="text-[11px] tracking-[0.3px] text-neutral-500 dark:text-neutral-400">
            Obrigatório
          </span>
        </div>
        <div className="relative flex items-center">
          <Mail className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
          <Input
            aria-invalid={Boolean(error)}
            autoComplete="email"
            className="pr-4 pl-9"
            disabled={isPending}
            id="email"
            inputMode="email"
            placeholder="seu.email@exemplo.com"
            type="email"
            {...form.register('email')}
          />
        </div>
        {error ? (
          <p className="text-destructive text-xs">{error.message}</p>
        ) : null}
      </div>

      <div className="flex items-start gap-3 rounded-lg bg-black/3 p-3 text-xs leading-5 text-neutral-600 dark:bg-white/4 dark:text-neutral-300">
        <Clock3 className="text-primary-700 dark:text-primary-300 mt-0.5 size-4 shrink-0" />
        <p>
          Você receberá um link seguro válido por{' '}
          <span className="text-primary-800 dark:text-primary-300 font-semibold">
            {RESET_LINK_VALIDITY_MINUTES} minutos
          </span>{' '}
          após o envio.
        </p>
      </div>

      <Button
        aria-busy={isPending}
        className="group h-10 w-full"
        disabled={isPending}
        nativeButton={false}
        type="submit"
      >
        <span className="relative z-10 flex items-center space-x-2 tracking-[0.14px]">
          {isPending ? (
            <>
              <span>Enviando link...</span>
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
            </>
          ) : (
            <>
              <span>Enviar link de recuperação</span>
              <SendHorizonal className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </span>
      </Button>
    </form>
  )
}
