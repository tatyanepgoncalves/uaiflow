'use client'

import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
} from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useResetPassword } from '@/hooks/public/use-reset-password'
import { cn } from '@/lib/utils'
import { resetPasswordFormSchema } from '@/schemas/auth/reset-schema'
import TokenNotFound from './token-not-found'

const inputBaseClass =
  'h-11 rounded-xl border-zinc-300/90 bg-white/90 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus-visible:border-violet-500 focus-visible:ring-2 focus-visible:ring-violet-500/25 dark:border-zinc-800 dark:bg-zinc-900/85 dark:text-zinc-100 dark:placeholder:text-zinc-500'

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

  const passwordsMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword

  function handleNewPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNewPassword(e.target.value)
  }

  function handleConfirmPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(e.target.value)
  }

  function handleTogglePasswordVisibility() {
    setShowPassword((prev) => !prev)
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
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
    },
    [confirmPassword, mutateAsync, newPassword, token]
  )

  if (!token) {
    return <TokenNotFound />
  }

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-xl shadow-violet-950/10 backdrop-blur-xl sm:p-7 dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-black/40">
      {/* Linha de destaque superior em violet e purple */}
      <div
        aria-hidden="true"
        className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-violet-500/60 to-transparent dark:via-purple-400/50"
      />

      {/* Cabeçalho */}
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:text-purple-300">
          Nova palavra-passe
        </span>

        <div className="relative mt-3.5 mb-3 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-violet-500/25 blur-xl"
          />
          <div className="relative flex size-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-linear-to-br from-purple-600/15 to-violet-600/20 text-violet-600 dark:text-violet-300">
            <KeyRound aria-hidden="true" className="size-5" />
          </div>
        </div>

        <h1 className="font-heading text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Redefinir senha
        </h1>
        <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Escolha uma nova senha segura para acessar sua conta UAIFlow e
          continuar seus blocos diários de chunks.
        </p>
      </div>

      {/* Formulário */}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="group/field space-y-1.5">
          <Label
            className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
            htmlFor="newPassword"
          >
            Nova senha
          </Label>

          <div className="relative flex items-center">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 size-4 shrink-0 text-zinc-400 transition-colors group-focus-within/field:text-violet-500"
            />
            <Input
              aria-invalid={Boolean(fieldErrors.newPassword)}
              className={cn(inputBaseClass, 'pr-11 pl-10')}
              disabled={isPending}
              id="newPassword"
              onChange={handleNewPasswordChange}
              placeholder="Mínimo 8 caracteres"
              required
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
            />
            <button
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute right-2 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-violet-500/10 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300"
              onClick={handleTogglePasswordVisibility}
              type="button"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" className="size-4" />
              ) : (
                <Eye aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>

          {fieldErrors.newPassword ? (
            <p className="text-xs font-medium text-red-500 dark:text-red-400">
              {fieldErrors.newPassword}
            </p>
          ) : null}
        </div>

        <div className="group/field space-y-1.5">
          <div className="flex items-center justify-between">
            <Label
              className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
              htmlFor="confirmPassword"
            >
              Confirmar nova senha
            </Label>

            {passwordsMatch ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 aria-hidden="true" className="size-3.5" />
                Coincidem
              </span>
            ) : null}
          </div>

          <div className="relative flex items-center">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 size-4 shrink-0 text-zinc-400 transition-colors group-focus-within/field:text-violet-500"
            />
            <Input
              aria-invalid={Boolean(fieldErrors.confirmPassword)}
              className={cn(inputBaseClass, 'pr-4 pl-10')}
              disabled={isPending}
              id="confirmPassword"
              onChange={handleConfirmPasswordChange}
              placeholder="Repita a nova senha"
              required
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
            />
          </div>

          {fieldErrors.confirmPassword ? (
            <p className="text-xs font-medium text-red-500 dark:text-red-400">
              {fieldErrors.confirmPassword}
            </p>
          ) : null}
        </div>

        <Button
          className="mt-2 h-11 w-full cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-violet-600 font-semibold text-white shadow-md shadow-violet-600/25 transition-all duration-200 hover:from-purple-500 hover:to-violet-500 hover:shadow-lg hover:shadow-violet-600/35 disabled:opacity-55"
          disabled={isPending || !newPassword || !confirmPassword}
          nativeButton={false}
          type="submit"
        >
          {isPending ? (
            <>
              <Loader2
                aria-hidden="true"
                className="mr-2 size-4 animate-spin"
              />
              <span>A redefinir...</span>
            </>
          ) : (
            'Redefinir senha'
          )}
        </Button>
      </form>

      {/* Rodapé */}
      <div className="mt-5 border-t border-zinc-200/70 pt-4 text-center dark:border-zinc-800/80">
        <Link
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 underline-offset-4 transition hover:text-purple-500 hover:underline dark:text-violet-400 dark:hover:text-purple-300"
          href="/?auth=entrar"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Voltar para o login
        </Link>
      </div>
    </div>
  )
}
