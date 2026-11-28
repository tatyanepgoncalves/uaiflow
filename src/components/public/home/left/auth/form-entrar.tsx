'use client'

import { ArrowRight, AtSign, Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import useLogin from '@/hooks/public/use-login'

export default function FormEntrar() {
  const { form, onSubmit } = useLogin()
  const [showPassword, setShowPassword] = useState(false)

  const handleTogglePassword = useCallback(() => {
    setShowPassword((current) => !current)
  }, [])

  return (
    <form className="w-full space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      {/* E-mail */}
      <div className="space-y-2">
        <Label className="tracking-[0.24px]" htmlFor="email">
          E-mail
        </Label>
        <div className="bg-primary-100 border-primary-200 relative flex items-center rounded-md border">
          <AtSign className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
          <Input
            className="pr-4 pl-9"
            id="email"
            placeholder="voce@exemplo.com"
            type="email"
            {...form.register('email')}
          />
        </div>

        {form.formState.errors.email ? (
          <p className="text-sm text-red-500">
            {form.formState.errors.email.message}
          </p>
        ) : null}
      </div>

      {/* Senha */}
      <div className="space-y-2">
        <Label className="tracking-[0.24px]" htmlFor="password">
          Senha
        </Label>
        <div className="flex flex-col gap-1">
          <div className="bg-primary-100 border-primary-200 relative flex items-center rounded-md border">
            <Lock className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
            <Input
              className="pr-4 pl-9"
              id="password"
              placeholder="••••••••••••"
              type={showPassword ? 'text' : 'password'}
              {...form.register('password')}
            />

            <button
              className="absolute right-3.5"
              onClick={handleTogglePassword}
              type="button"
            >
              {showPassword ? (
                <EyeOff className="text-text-tertiary h-4 w-4" />
              ) : (
                <Eye className="text-text-tertiary h-4 w-4" />
              )}
            </button>
          </div>

          <Link
            className="text-right text-xs text-zinc-600 hover:underline dark:text-zinc-400"
            href="/esqueci-senha"
          >
            Esqueceu sua senha?
          </Link>
        </div>
        {form.formState.errors.password ? (
          <p className="text-sm text-red-500">
            {form.formState.errors.password.message}
          </p>
        ) : null}
      </div>

      <Button
        aria-busy={form.formState.isSubmitting}
        className="h-10 w-full min-w-0"
        // className="group text-md bg-primary-400 shadow-primary-500/45 relative flex h-10 w-full items-center justify-center space-x-2 overflow-hidden rounded-full px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 active:scale-95 disabled:opacity-50"
        disabled={form.formState.isSubmitting}
        type="submit"
      >
        <span className="relative z-10 flex items-center space-x-2 tracking-[0.14px]">
          {form.formState.isSubmitting ? (
            <>
              <p>Entrando...</p>
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
            </>
          ) : (
            <>
              <span>Entrar no UAIFlow</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}

          {/*  */}
        </span>
      </Button>

      <p className="text-center text-[11px] tracking-[0.44px] text-neutral-500">
        Não tem uma conta?{' '}
        <Link className="font-semibold hover:underline" href="/cadastrar">
          Cadastrar-se
        </Link>
      </p>
    </form>
  )
}
