'use client'

import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useResetPassword } from '@/hooks/public/use-reset-password'
import { resetPasswordFormSchema } from '@/schemas/auth/reset-schema'
import TokenNotFound from './token-not-found'

export function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token') ?? ''

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{
    newPassword?: string
    confirmPassword?: string
  }>({})

  const { mutateAsync, isPending } = useResetPassword()

  if (!token) {
    return <TokenNotFound />
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFieldErrors({})

    const validation = resetPasswordFormSchema.safeParse({
      confirmPassword,
      newPassword,
    })

    if (!validation.success) {
      const formattedErrors: {
        newPassword?: string
        confirmPassword?: string
      } = {}
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as 'newPassword' | 'confirmPassword'
        formattedErrors[field] = issue.message
      }
      setFieldErrors(formattedErrors)
      return
    }

    await mutateAsync({
      newPassword: validation.data.newPassword,
      token,
    })
  }

  return (
    <div className="w-full space-y-6 p-8">
      <div className="space-y-2 text-center">
        <h1 className="font-heading text-foreground text-2xl font-bold">
          Redefinir senha
        </h1>
        <p className="text-muted-foreground text-sm">
          Digite o e-mail cadastrado na sua conta. Vamos enviar um link seguro
          para você restabelecer o acesso e retomar sua rotina diária de fixação
          lexical sem perder seu ritmo neural.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label
            className="text-foreground text-sm font-medium"
            htmlFor="newPassword"
          >
            Nova senha
          </label>
          <div className="relative">
            <Input
              className="h-11 pr-10"
              disabled={isPending}
              id="newPassword"
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              required
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
            />
            <button
              aria-label="Alternar visibilidade da senha"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
              onClick={() => setShowPassword((prev) => !prev)}
              type="button"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {fieldErrors.newPassword ? (
            <p className="text-destructive text-xs">
              {fieldErrors.newPassword}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            className="text-foreground text-sm font-medium"
            htmlFor="confirmPassword"
          >
            Confirmar nova senha
          </label>
          <Input
            className="h-11 rounded-2xl"
            disabled={isPending}
            id="confirmPassword"
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repita a nova senha"
            required
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
          />
          {fieldErrors.confirmPassword ? (
            <p className="text-destructive text-xs">
              {fieldErrors.confirmPassword}
            </p>
          ) : null}
        </div>

        <Button
          className="h-11 w-full rounded-full font-semibold"
          disabled={isPending || !newPassword || !confirmPassword}
          type="submit"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Redefinindo...
            </>
          ) : (
            'Redefinir senha'
          )}
        </Button>
      </form>

      <div className="pt-2 text-center">
        <Link
          className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
          href="/?auth=entrar"
        >
          <ArrowLeft className="size-3.5" />
          Voltar para o login
        </Link>
      </div>
    </div>
  )
}
