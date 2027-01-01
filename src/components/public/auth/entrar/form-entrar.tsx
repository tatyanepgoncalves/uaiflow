'use client'

import { ArrowRight, AtSign, Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import useLogin from '@/hooks/public/use-login'

const inputClass =
  'h-10 rounded-xl border-zinc-300/90 bg-white/90 pr-4 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/25 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:placeholder:text-zinc-500'

const submitButtonClass =
  'group h-10 w-full cursor-pointer rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 font-semibold text-white shadow-md shadow-violet-600/20 transition-all duration-200 hover:from-purple-500 hover:to-violet-500 hover:shadow-lg hover:shadow-violet-600/30 disabled:opacity-60'

export default function FormEntrar() {
  const { form, onSubmit } = useLogin()
  const [showPassword, setShowPassword] = useState(false)

  const handleTogglePassword = useCallback(() => {
    setShowPassword((current) => !current)
  }, [])

  return (
    <form className="w-full space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      {/* E-mail */}
      <div className="group/field space-y-1.5">
        <Label
          className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
          htmlFor="email"
        >
          E-mail
        </Label>
        <div className="relative flex items-center">
          <AtSign
            aria-hidden="true"
            className="pointer-events-none absolute left-3 size-4 shrink-0 text-zinc-400 transition-colors group-focus-within/field:text-violet-500"
          />
          <Input
            className={inputClass}
            id="email"
            placeholder="voce@exemplo.com"
            type="email"
            {...form.register('email')}
          />
        </div>

        {form.formState.errors.email ? (
          <p className="text-xs font-medium text-red-500 dark:text-red-400">
            {form.formState.errors.email.message}
          </p>
        ) : null}
      </div>

      {/* Senha */}
      <div className="group/field space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label
            className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
            htmlFor="password"
          >
            Senha
          </Label>

          <Link
            className="text-xs font-medium text-purple-600 underline-offset-4 transition hover:text-violet-500 hover:underline dark:text-purple-400 dark:hover:text-violet-300"
            href="/esqueci-senha"
          >
            Esqueceu sua senha?
          </Link>
        </div>

        <div className="relative flex items-center">
          <Lock
            aria-hidden="true"
            className="pointer-events-none absolute left-3 size-4 shrink-0 text-zinc-400 transition-colors group-focus-within/field:text-violet-500"
          />
          <Input
            className={`${inputClass} pr-10`}
            id="password"
            placeholder="••••••••••••"
            type={showPassword ? 'text' : 'password'}
            {...form.register('password')}
          />

          <button
            aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            className="absolute right-1.5 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-violet-500/10 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300"
            onClick={handleTogglePassword}
            type="button"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>

        {form.formState.errors.password ? (
          <p className="text-xs font-medium text-red-500 dark:text-red-400">
            {form.formState.errors.password.message}
          </p>
        ) : null}
      </div>

      <Button
        aria-busy={form.formState.isSubmitting}
        className={submitButtonClass}
        disabled={form.formState.isSubmitting}
        nativeButton={true}
        type="submit"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {form.formState.isSubmitting ? (
            <>
              <span>Entrando...</span>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            </>
          ) : (
            <>
              <span>Entrar no UAIFlow</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </>
          )}
        </span>
      </Button>

      <p className="pt-1 text-center text-xs text-zinc-500 dark:text-zinc-400">
        Não tem uma conta?{' '}
        <Link
          className="font-semibold text-violet-600 underline-offset-4 transition hover:text-purple-500 hover:underline dark:text-violet-400 dark:hover:text-purple-300"
          href="/cadastrar"
        >
          Cadastrar-se
        </Link>
      </p>
    </form>
  )
}
