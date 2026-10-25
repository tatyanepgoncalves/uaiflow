// form-content.tsx
import { CheckCircle2, Eye, EyeOff, Lock, X } from 'lucide-react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getPasswordCriteria } from '@/lib/get-password-criteria'
import type { UpdateUserPasswordFormData } from '@/schemas/users/update-user-schema'

interface FormContentProps {
  errors: FieldErrors<UpdateUserPasswordFormData>
  handleCancel: () => void
  handleSubmit: React.FormEventHandler<HTMLFormElement>
  isSubmitting: boolean
  newPassword: string
  passedCriteriaCount: number
  register: UseFormRegister<UpdateUserPasswordFormData>
  showConfirm: boolean
  showNew: boolean
  toggleShowConfirm: () => void
  toggleShowNew: () => void
}

export default function FormContent({
  errors,
  handleSubmit,
  isSubmitting,
  register,
  toggleShowConfirm,
  toggleShowNew,
  showConfirm,
  showNew,
  newPassword,
  passedCriteriaCount,
  handleCancel,
}: FormContentProps) {
  const { hasMinLength, hasSpecialChar, hasUpperCase, hasNumber } =
    getPasswordCriteria(newPassword)
  const strengthLabel = [
    'Muito fraca',
    'Fraca',
    'Média',
    'Forte',
    'Muito forte',
  ][passedCriteriaCount]

  return (
    <div className="space-y-6 pt-4">
      {/* CAMPOS DE SENHA (GRID DE 3 COLUNAS) */}
      <form
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
        id="password-form"
        onSubmit={handleSubmit}
      >
        {/* Nova Senha */}
        <div className="space-y-1.5">
          <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
            Nova Senha
          </Label>
          <div className="relative">
            <Input
              aria-invalid={Boolean(errors.password)}
              className="h-11 rounded-lg border-zinc-200 bg-zinc-50/50 pr-10 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
              placeholder="Digite a nova..."
              type={showNew ? 'text' : 'password'}
              {...register('password', { deps: 'confirmPassword' })}
            />
            <button
              className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-200"
              onClick={toggleShowNew}
              type="button"
            >
              {showNew ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password?.message ? (
            <p className="text-red-500 text-xs">{errors.password.message}</p>
          ) : null}
        </div>

        {/* Confirmar Nova Senha */}
        <div className="space-y-1.5">
          <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
            Confirmar Nova Senha
          </Label>
          <div className="relative">
            <Input
              aria-invalid={Boolean(errors.confirmPassword)}
              className="h-11 rounded-lg border-zinc-200 bg-zinc-50/50 pr-10 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
              placeholder="Confirme a nova..."
              type={showConfirm ? 'text' : 'password'}
              {...register('confirmPassword')}
            />
            <button
              className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-200"
              onClick={toggleShowConfirm}
              type="button"
            >
              {showConfirm ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword?.message ? (
            <p className="text-red-500 text-xs">
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>
      </form>

      {/* 3. PAINEL DE FORÇA DA SENHA (4 BARRAS) */}
      <div className="space-y-4 rounded-2xl border border-purple-100 bg-[#F9F8FE] p-4 sm:p-5 dark:border-white/5 dark:bg-[#140e29]">
        <div className="flex items-center justify-between">
          <span className="font-medium text-xs text-zinc-500 dark:text-zinc-400">
            Força da nova senha:
          </span>
          <div
            className={`flex items-center gap-1.5 font-semibold text-xs ${passedCriteriaCount === 4 ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-500 dark:text-zinc-400'}`}
          >
            {passedCriteriaCount === 4 ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : null}
            <span>
              {strengthLabel} ({passedCriteriaCount}/4)
            </span>
          </div>
        </div>

        {/* Barras Segmentadas */}
        <div className="grid grid-cols-4 gap-2">
          <div
            className={`h-1.5 rounded-full transition-colors ${passedCriteriaCount >= 1 ? 'bg-emerald-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}
          />
          <div
            className={`h-1.5 rounded-full transition-colors ${passedCriteriaCount >= 2 ? 'bg-emerald-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}
          />
          <div
            className={`h-1.5 rounded-full transition-colors ${passedCriteriaCount >= 3 ? 'bg-emerald-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}
          />
          <div
            className={`h-1.5 rounded-full transition-colors ${passedCriteriaCount >= 4 ? 'bg-emerald-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}
          />
        </div>

        {/* Critérios */}
        <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2 md:grid-cols-4">
          <div
            className={`flex items-center gap-1.5 text-[11px] ${hasMinLength ? 'font-medium text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'}`}
          >
            <span>✓</span> Pelo menos 8 caracteres
          </div>
          <div
            className={`flex items-center gap-1.5 text-[11px] ${hasSpecialChar ? 'font-medium text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'}`}
          >
            <span>✓</span> 1 caractere especial (!@#$)
          </div>
          <div
            className={`flex items-center gap-1.5 text-[11px] ${hasUpperCase ? 'font-medium text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'}`}
          >
            <span>✓</span> 1 letra maiúscula
          </div>
          <div
            className={`flex items-center gap-1.5 text-[11px] ${hasNumber ? 'font-medium text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'}`}
          >
            <span>✓</span> Números inclusos
          </div>
        </div>
      </div>

      {/* 4. BOTÕES DE AÇÃO NO RODAPÉ */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          className="h-11 rounded-full border-zinc-300 px-6 text-xs sm:text-sm dark:border-zinc-700 dark:bg-transparent dark:text-zinc-300"
          onClick={handleCancel}
          type="button"
          variant="outline"
        >
          <X className="mr-2 h-4 w-4" />
          Cancelar
        </Button>

        <Button
          className="h-11 rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] px-6 font-semibold text-white text-xs shadow-[#6E44FF]/30 shadow-lg transition-all hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
          disabled={isSubmitting}
          form="password-form"
          type="submit"
        >
          <Lock className="mr-2 h-4 w-4" />
          Atualizar Senha de Acesso
        </Button>
      </div>
    </div>
  )
}
