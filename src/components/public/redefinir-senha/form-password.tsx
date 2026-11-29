import { Clock3, Loader2, SendHorizonal } from 'lucide-react'
import Image from 'next/image'
import type { UseFormReturn } from 'react-hook-form'
import BadgePassword from '@/assets/badge-password.png'
import ResetPassword from '@/assets/reset-password.png'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { ForgotPasswordFormData } from '@/schemas/auth/forgot-password-schema'

interface FormPasswordProps {
  form: UseFormReturn<ForgotPasswordFormData>
  isPending: boolean
  onSubmit: (email: string) => void
}

export default function FormPassword({
  isPending,
  form,
  onSubmit,
}: FormPasswordProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full">
        <Image alt="Reset Password" src={ResetPassword} />
        <Image
          alt="Badge Password"
          className="absolute -top-1 -right-1 animate-bounce"
          src={BadgePassword}
        />
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-[-0.8px] text-neutral-700">
          Recuperar senha
        </h1>
        <p className="text-neutral-600">
          Não se preocupe! Digite o e-mail cadastrado na sua conta UAIFlow e
          enviaremos as instruções para criar uma nova senha.
        </p>
      </div>

      <form
        action=""
        className="w-full space-y-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="space-y-2">
          <Label className="pl-2" htmlFor="email">
            E-mail cadastrado
          </Label>
          <Input
            disabled={isPending}
            id="email"
            placeholder="seu.email@exemplo.com"
            type="email"
            {...form.register('email')}
          />
          {form.formState.errors.email ? (
            <p className="text-sm text-red-500">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-5 rounded-[8px] bg-neutral-200 px-5 py-2 text-neutral-500">
          <Clock3 className="size-5 shrink-0" />
          <p className="text-left text-sm">
            Você receberá um link seguro válido por{' '}
            <span className="text-primary-600 font-semibold">30 minutos</span>{' '}
            após o envio.
          </p>
        </div>

        <Button
          className="w-full rounded-md p-6"
          disabled={isPending}
          type="submit"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Enviando link...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Enviar link de recuperação
              <SendHorizonal />
            </span>
          )}
        </Button>
      </form>
    </div>
  )
}
