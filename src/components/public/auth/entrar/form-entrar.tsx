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
      <div className="group/field space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <div className="relative flex items-center rounded-md">
          <AtSign className="text-text-tertiary pointer-events-none absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
          <Input
            className="pr-4 pl-10"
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
      <div className="group/field space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Senha</Label>

          <Link
            className="text-right text-xs text-neutral-600 hover:underline dark:text-neutral-400"
            href="/esqueci-senha"
          >
            Esqueceu sua senha?
          </Link>
        </div>
        <div className="flex flex-col gap-1">
          <div className="relative flex items-center rounded-md">
            <Lock className="text-text-tertiary pointer-events-none absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
            <Input
              className="pr-10 pl-10"
              id="password"
              placeholder="••••••••••••"
              type={showPassword ? 'text' : 'password'}
              {...form.register('password')}
            />

            <button
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute top-1/2 right-2 z-10 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-neutral-500 hover:text-neutral-700 dark:text-neutral-300 dark:hover:text-neutral-100"
              onClick={handleTogglePassword}
              type="button"
            >
              {showPassword ? (
                <EyeOff className="size-4 shrink-0" />
              ) : (
                <Eye className="size-4 shrink-0" />
              )}
            </button>
          </div>
        </div>
        {form.formState.errors.password ? (
          <p className="text-sm text-red-500">
            {form.formState.errors.password.message}
          </p>
        ) : null}
      </div>

      <Button
        aria-busy={form.formState.isSubmitting}
        className="group h-10 w-full min-w-0"
        disabled={form.formState.isSubmitting}
        type="submit"
        variant="auth"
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
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </span>
      </Button>

      <p className="text-center text-[11px] tracking-[0.44px] text-neutral-400">
        Não tem uma conta?{' '}
        <Link className="font-semibold hover:underline" href="/cadastrar">
          Cadastrar-se
        </Link>
      </p>
    </form>
  )
}
