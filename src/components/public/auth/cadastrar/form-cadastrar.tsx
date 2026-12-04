'use client'

import {
  ArrowRight,
  AtSign,
  Eye,
  EyeOff,
  IdCard,
  Loader2,
  Lock,
} from 'lucide-react'
import Link from 'next/link'
import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import useRegister from '@/hooks/public/use-register'

export default function FormCadastrar() {
  const { form, onSubmit } = useRegister()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = form.handleSubmit((values) => onSubmit(values as never))

  const handleTogglePassword = useCallback(() => {
    setShowPassword((current) => !current)
  }, [])

  const handleToggleConfirmPassword = useCallback(() => {
    setShowConfirmPassword((current) => !current)
  }, [])

  return (
    <form className="w-full space-y-4" onSubmit={handleSubmit}>
      {/* Name */}
      <div className="group/field space-y-2">
        <Label htmlFor="name">Nome</Label>
        <div className="relative flex items-center">
          <IdCard className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
          <Input
            className="pr-4 pl-10"
            id="name"
            placeholder="Seu nome"
            type="text"
            {...form.register('name')}
          />
        </div>

        {form.formState.errors.name ? (
          <p className="text-sm text-red-500">
            {form.formState.errors.name.message}
          </p>
        ) : null}
      </div>

      {/* E-mail */}
      <div className="group/field space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <div className="relative flex items-center">
          <AtSign className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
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

      <div className="grid grid-cols-2 gap-4">
        {/* Área de Atuação */}
        <div className="group/field space-y-2">
          <Label htmlFor="professionArea">Área de Atuação</Label>
          <Input
            className="pr-4"
            id="professionArea"
            placeholder="Ex: Desenvolvimento, Design..."
            type="text"
            {...form.register('professionArea')}
          />

          {form.formState.errors.professionArea ? (
            <p className="text-sm text-red-500">
              {form.formState.errors.professionArea.message}
            </p>
          ) : null}
        </div>

        {/* Idioma nativo */}
        <div className="group/field space-y-2">
          <Label htmlFor="nativeLanguage">Idioma nativo</Label>
          <Input
            className="pr-4"
            id="nativeLanguage"
            placeholder="Português, Inglês..."
            type="text"
            {...form.register('nativeLanguage')}
          />

          {form.formState.errors.nativeLanguage ? (
            <p className="text-sm text-red-500">
              {form.formState.errors.nativeLanguage.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Senha */}
        <div className="group/field space-y-2">
          <Label htmlFor="password">Senha</Label>
          <div className="relative flex items-center justify-between">
            <Lock className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
            <Input
              className="pr-10 pl-10"
              id="password"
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
                <EyeOff className="text-text-tertiary h-4 w-4" />
              ) : (
                <Eye className="text-text-tertiary h-4 w-4" />
              )}
            </button>
          </div>
          {form.formState.errors.password ? (
            <p className="text-sm text-red-500">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>

        {/* Confirmar Senha */}
        <div className="group/field space-y-2">
          <Label htmlFor="confirmPassword">Confirmar Senha</Label>
          <div className="relative flex items-center">
            <Lock className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
            <Input
              className="pr-10 pl-10"
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              {...form.register('confirmPassword')}
            />

            <button
              aria-label={
                showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'
              }
              className="absolute top-1/2 right-2 z-10 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-neutral-500 hover:text-neutral-700 dark:text-neutral-300 dark:hover:text-neutral-100"
              onClick={handleToggleConfirmPassword}
              type="button"
            >
              {showConfirmPassword ? (
                <EyeOff className="text-text-tertiary h-4 w-4" />
              ) : (
                <Eye className="text-text-tertiary h-4 w-4" />
              )}
            </button>
          </div>
          {form.formState.errors.confirmPassword ? (
            <p className="text-sm text-red-500">
              {form.formState.errors.confirmPassword.message}
            </p>
          ) : null}
        </div>
      </div>

      <Button
        aria-busy={form.formState.isSubmitting}
        className="group h-10 w-full"
        disabled={form.formState.isSubmitting}
        type="submit"
        variant="auth"
      >
        <span className="relative z-10 flex items-center space-x-2 tracking-[0.14px]">
          {form.formState.isSubmitting ? (
            <>
              <span>Cadastrando...</span>
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
            </>
          ) : (
            <>
              <span>Cadastrar no UAIFlow</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </span>
      </Button>

      <p className="text-center text-[11px] tracking-[0.44px] text-neutral-500">
        Já tem conta?{' '}
        <Link
          className="font-semibold underline-offset-4 hover:underline"
          href="/"
        >
          Entrar
        </Link>
      </p>
    </form>
  )
}
