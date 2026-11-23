'use client'

import { ArrowRight, AtSign, Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useState } from 'react'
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
    <div className="space-y-4">
      <div className="space-y-2">
        <h2 className="text-foreground text-xl font-bold md:text-2xl">
          Bem-vindo de volta ao Flow
        </h2>
        <p className="text-md text-text-tertiary">
          Retome sua sessão diária de neuroaprendizagem exatamente de onde
          parou.
        </p>
      </div>

      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        {/* E-mail */}
        <div className="space-y-2">
          <Label className="tracking-[0.24px]" htmlFor="email">
            E-mail
          </Label>
          <div className="relative flex items-center">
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
            <div className="relative flex items-center">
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

        <button
          aria-busy={form.formState.isSubmitting}
          className="group text-md relative flex h-9 w-full items-center justify-center space-x-2 overflow-hidden rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] px-6 py-3 font-semibold text-white shadow-lg shadow-[#6E44FF]/45 transition-all duration-300 active:scale-95 disabled:opacity-50"
          disabled={form.formState.isSubmitting}
          type="submit"
        >
          {/* Camada de hover sólida que aparece suavemente */}
          <span className="pointer-events-none absolute inset-0 bg-[#6E44FF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Conteúdo do Botão (fica acima do overlay por causa do relative) */}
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
        </button>

        <p className="text-text-tertiary text-center text-[11px] tracking-[0.44px]">
          Retome sua sequência para manter o estímulo sináptico ativo
        </p>
      </form>
    </div>
  )
}
