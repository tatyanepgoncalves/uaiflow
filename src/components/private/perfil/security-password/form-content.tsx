// form-content.tsx
import { CheckCircle2, Eye, EyeOff, Lock, X } from 'lucide-react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getPasswordCriteria } from '@/lib/get-password-criteria'
import { cn } from '@/lib/utils'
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

const STRENGTH_LABELS = [
  'Muito fraca',
  'Fraca',
  'Média',
  'Forte',
  'Muito forte',
] as const

const inputClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 h-11 w-full rounded-xl pr-10 text-xs sm:text-sm'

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
  const strengthLabel = STRENGTH_LABELS[passedCriteriaCount] ?? 'Muito fraca'

  const criteriaList = [
    { label: 'Pelo menos 8 caracteres', met: hasMinLength },
    { label: '1 caractere especial (!@#$)', met: hasSpecialChar },
    { label: '1 letra maiúscula', met: hasUpperCase },
    { label: 'Números inclusos', met: hasNumber },
  ]

  return (
    <div className="space-y-5 pt-1">
      <form
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
        id="password-form"
        onSubmit={handleSubmit}
      >
        <div className="min-w-0 space-y-1.5">
          <Label
            className="text-foreground text-xs font-semibold"
            htmlFor="new-password"
          >
            Nova Senha
          </Label>
          <div className="relative">
            <Input
              aria-invalid={Boolean(errors.password)}
              className={inputClass}
              id="new-password"
              placeholder="Digite a nova senha..."
              type={showNew ? 'text' : 'password'}
              {...register('password', { deps: 'confirmPassword' })}
            />
            <button
              aria-label={showNew ? 'Ocultar nova senha' : 'Mostrar nova senha'}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer transition-colors"
              onClick={toggleShowNew}
              type="button"
            >
              {showNew ? (
                <EyeOff aria-hidden="true" className="size-4" />
              ) : (
                <Eye aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          {errors.password?.message ? (
            <p className="text-destructive text-xs font-medium" role="alert">
              {errors.password.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-1.5">
          <Label
            className="text-foreground text-xs font-semibold"
            htmlFor="confirm-password"
          >
            Confirmar Nova Senha
          </Label>
          <div className="relative">
            <Input
              aria-invalid={Boolean(errors.confirmPassword)}
              className={inputClass}
              id="confirm-password"
              placeholder="Confirme a nova senha..."
              type={showConfirm ? 'text' : 'password'}
              {...register('confirmPassword')}
            />
            <button
              aria-label={
                showConfirm
                  ? 'Ocultar confirmação de senha'
                  : 'Mostrar confirmação de senha'
              }
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer transition-colors"
              onClick={toggleShowConfirm}
              type="button"
            >
              {showConfirm ? (
                <EyeOff aria-hidden="true" className="size-4" />
              ) : (
                <Eye aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword?.message ? (
            <p className="text-destructive text-xs font-medium" role="alert">
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>
      </form>

      <div className="border-border/80 bg-muted/45 space-y-4 rounded-2xl border p-4 sm:p-5 dark:bg-zinc-900/50">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-muted-foreground text-xs font-medium">
            Força da nova senha:
          </span>
          <div
            className={cn(
              'flex items-center gap-1.5 text-xs font-semibold tabular-nums',
              passedCriteriaCount === 4
                ? 'text-purple-700 dark:text-violet-300'
                : 'text-muted-foreground'
            )}
          >
            {passedCriteriaCount === 4 ? (
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
            ) : null}
            <span>
              {strengthLabel} ({passedCriteriaCount}/4)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((step) => (
            <div
              className={cn(
                'h-1.5 rounded-full transition-all duration-200',
                passedCriteriaCount >= step
                  ? 'bg-linear-to-r from-purple-600 to-violet-500'
                  : 'bg-muted dark:bg-zinc-800'
              )}
              key={step}
            />
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2 lg:grid-cols-4">
          {criteriaList.map((criterion) => (
            <li
              className={cn(
                'flex items-center gap-1.5 text-xs transition-colors',
                criterion.met
                  ? 'font-semibold text-purple-700 dark:text-violet-300'
                  : 'text-muted-foreground'
              )}
              key={criterion.label}
            >
              <span aria-hidden="true">{criterion.met ? '✓' : '•'}</span>
              <span>{criterion.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end sm:gap-3">
        <Button
          className="border-border/90 h-11 w-full gap-2 rounded-xl px-5 text-xs font-semibold hover:bg-purple-500/10 sm:w-auto sm:text-sm"
          onClick={handleCancel}
          type="button"
          variant="outline"
        >
          <X aria-hidden="true" className="size-4 shrink-0" />
          <span>Cancelar</span>
        </Button>

        <Button
          className="h-11 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 text-xs font-semibold text-white shadow-md shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:text-sm"
          disabled={isSubmitting}
          form="password-form"
          type="submit"
        >
          <Lock aria-hidden="true" className="size-4 shrink-0" />
          <span>
            {isSubmitting ? 'Atualizando...' : 'Atualizar Senha de Acesso'}
          </span>
        </Button>
      </div>
    </div>
  )
}
