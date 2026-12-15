import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { UpdateUserFormData } from '@/schemas/users/update-user-schema'
import type { User } from '@/types/user'

interface FormContentProps {
  errors: FieldErrors<UpdateUserFormData>
  handleCancel: () => void
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  register: UseFormRegister<UpdateUserFormData>
  user: User | null
}

const inputClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 h-11 w-full rounded-xl text-sm'

const labelClass =
  'text-muted-foreground text-[11px] font-semibold tracking-wider uppercase'

export default function FormContent({
  handleSubmit,
  errors,
  register,
}: FormContentProps) {
  return (
    <form
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      id="account-form"
      onSubmit={handleSubmit}
    >
      <div className="space-y-1.5">
        <Label className={labelClass} htmlFor="name">
          Nome
        </Label>
        <Input
          className={inputClass}
          id="name"
          {...register('name')}
          type="text"
        />
        {errors.name ? (
          <p className="text-destructive pl-1 text-xs font-medium" role="alert">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label className={labelClass} htmlFor="email">
          Email
        </Label>
        <Input
          className={inputClass}
          id="email"
          {...register('email')}
          type="email"
        />
        {errors.email ? (
          <p className="text-destructive pl-1 text-xs font-medium" role="alert">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label className={labelClass} htmlFor="professionArea">
          Profissão
        </Label>
        <Input
          className={inputClass}
          id="professionArea"
          {...register('professionArea')}
          type="text"
        />
        {errors.professionArea ? (
          <p className="text-destructive pl-1 text-xs font-medium" role="alert">
            {errors.professionArea.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label className={labelClass} htmlFor="nativeLanguage">
          Idioma Nativo
        </Label>
        <Input
          className={inputClass}
          id="nativeLanguage"
          {...register('nativeLanguage')}
          type="text"
        />
        {errors.nativeLanguage ? (
          <p className="text-destructive pl-1 text-xs font-medium" role="alert">
            {errors.nativeLanguage.message}
          </p>
        ) : null}
      </div>
    </form>
  )
}
