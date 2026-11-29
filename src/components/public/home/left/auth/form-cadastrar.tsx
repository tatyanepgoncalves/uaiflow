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
      <div className="space-y-2">
        <Label className="tracking-[0.24px]" htmlFor="name">
          Nome
        </Label>
        <div className="relative flex items-center">
          <IdCard className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
          <Input
            className="pr-4 pl-9"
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

      {/* Área de Atuação */}
      <div className="space-y-2">
        <Label className="tracking-[0.24px]" htmlFor="professionArea">
          Área de Atuação
        </Label>
        <div className="relative flex items-center">
          <Input
            className="pr-4"
            id="professionArea"
            placeholder="Ex: Desenvolvimento, Design..."
            type="text"
            {...form.register('professionArea')}
          />
        </div>

        {form.formState.errors.professionArea ? (
          <p className="text-sm text-red-500">
            {form.formState.errors.professionArea.message}
          </p>
        ) : null}
      </div>

      {/* Idioma nativo */}
      <div className="space-y-2">
        <Label className="tracking-[0.24px]" htmlFor="nativeLanguage">
          Idioma nativo
        </Label>
        <div className="relative flex items-center">
          <Input
            className="pr-4"
            id="nativeLanguage"
            placeholder="Português, Inglês..."
            type="text"
            {...form.register('nativeLanguage')}
          />
        </div>

        {form.formState.errors.nativeLanguage ? (
          <p className="text-sm text-red-500">
            {form.formState.errors.nativeLanguage.message}
          </p>
        ) : null}
      </div>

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

      <div className="grid grid-cols-2 gap-4">
        {/* Senha */}
        <div className="space-y-2">
          <Label className="tracking-[0.24px]" htmlFor="password">
            Senha
          </Label>
          <div className="relative flex items-center">
            <Lock className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
            <Input
              className="pr-4 pl-9"
              id="password"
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
          {form.formState.errors.password ? (
            <p className="text-sm text-red-500">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>

        {/* Confirmar Senha */}
        <div className="space-y-2">
          <Label className="tracking-[0.24px]" htmlFor="confirmPassword">
            Confirmar Senha
          </Label>
          <div className="relative flex items-center">
            <Lock className="text-text-tertiary absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2" />
            <Input
              className="pr-4 pl-9"
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              {...form.register('confirmPassword')}
            />

            <button
              className="absolute right-3.5"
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
        className="h-10 w-full"
        disabled={form.formState.isSubmitting}
        type="submit"
        variant="auth"
      >
        {/* Conteúdo do Botão (fica acima do overlay por causa do relative) */}
        <span className="relative z-10 flex items-center space-x-2 tracking-[0.14px]">
          {form.formState.isSubmitting ? (
            <>
              <p>Cadastrando...</p>
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
            </>
          ) : (
            <>
              <span>Cadastrar no UAIFlow</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </span>
      </Button>

      <p className="text-center text-[11px] tracking-[0.44px] text-neutral-500">
        Já tem conta?{' '}
        <Link className="font-semibold hover:underline" href="/">
          Entrar
        </Link>
      </p>
    </form>
  )
}
