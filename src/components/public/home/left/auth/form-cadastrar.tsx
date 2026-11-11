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
import { useCallback, useState } from 'react'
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
    <div className="space-y-4">
      <div className="space-y-2">
        <h2 className="font-bold text-foreground text-xl md:text-2xl">
          Crie seu santuário de foco
        </h2>
        <p className="text-md text-text-tertiary">
          Inicie sua jornada neurocognitiva gratuita. Leva apenas 30 segundos.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Name */}
        <div className="space-y-2">
          <Label className="tracking-[0.24px]" htmlFor="name">
            Nome
          </Label>
          <div className="relative flex items-center">
            <IdCard className="absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2 text-text-tertiary" />
            <Input
              className="pr-4 pl-9"
              id="name"
              placeholder="Seu nome"
              type="text"
              {...form.register('name')}
            />
          </div>

          {form.formState.errors.name ? (
            <p className="text-red-500 text-sm">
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
            <p className="text-red-500 text-sm">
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
            <p className="text-red-500 text-sm">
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
            <AtSign className="absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2 text-text-tertiary" />
            <Input
              className="pr-4 pl-9"
              id="email"
              placeholder="voce@exemplo.com"
              type="email"
              {...form.register('email')}
            />
          </div>

          {form.formState.errors.email ? (
            <p className="text-red-500 text-sm">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        {/* Senha */}
        <div className="space-y-2">
          <Label className="tracking-[0.24px]" htmlFor="password">
            Senha
          </Label>
          <div className="relative flex items-center">
            <Lock className="absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2 text-text-tertiary" />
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
                <EyeOff className="h-4 w-4 text-text-tertiary" />
              ) : (
                <Eye className="h-4 w-4 text-text-tertiary" />
              )}
            </button>
          </div>
          {form.formState.errors.password ? (
            <p className="text-red-500 text-sm">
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
            <Lock className="absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2 text-text-tertiary" />
            <Input
              className="pr-4 pl-9"
              id="confirmPassword"
              placeholder="••••••••••••"
              type={showConfirmPassword ? 'text' : 'password'}
              {...form.register('confirmPassword')}
            />

            <button
              className="absolute right-3.5"
              onClick={handleToggleConfirmPassword}
              type="button"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4 text-text-tertiary" />
              ) : (
                <Eye className="h-4 w-4 text-text-tertiary" />
              )}
            </button>
          </div>
          {form.formState.errors.confirmPassword ? (
            <p className="text-red-500 text-sm">
              {form.formState.errors.confirmPassword.message}
            </p>
          ) : null}
        </div>

        <button
          aria-busy={form.formState.isSubmitting}
          className="group relative flex h-9 w-full items-center justify-center space-x-2 overflow-hidden rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] px-6 py-3 font-semibold text-md text-white shadow-[#6E44FF]/45 shadow-lg transition-all duration-300 active:scale-95 disabled:opacity-50"
          disabled={form.formState.isSubmitting}
          type="submit"
        >
          {/* Camada de hover sólida que aparece suavemente */}
          <span className="pointer-events-none absolute inset-0 bg-[#6E44FF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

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
        </button>

        <p className="text-center text-[11px] text-text-tertiary tracking-[0.44px]">
          Retome sua sequência para manter o estímulo sináptico ativo
        </p>
      </form>
    </div>
  )
}
