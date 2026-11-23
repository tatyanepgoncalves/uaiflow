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

export default function FormContent({
  handleSubmit,
  errors,
  register,
}: FormContentProps) {
  return (
    <form
      className="grid gap-4 md:grid-cols-2"
      id="account-form"
      onSubmit={handleSubmit}
    >
      {/* NOME */}
      <div className="space-y-1">
        <Label
          className="text-xs tracking-[0.24px] text-zinc-500 uppercase"
          htmlFor="name"
        >
          Nome
        </Label>
        <Input
          className="rounded-md"
          id="name"
          {...register('name')}
          type="text"
        />
        {errors.name ? (
          <p className="text-destructive pl-2 text-sm">{errors.name.message}</p>
        ) : null}
      </div>

      {/* EMAIL */}
      <div className="space-y-1">
        <Label
          className="text-xs tracking-[0.24px] text-zinc-500 uppercase"
          htmlFor="email"
        >
          Email
        </Label>
        <Input
          className="rounded-md"
          id="email"
          {...register('email')}
          type="email"
        />
        {errors.email ? (
          <p className="text-destructive pl-2 text-sm">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      {/* PROFISSÃO */}
      <div className="space-y-1">
        <Label
          className="text-xs tracking-[0.24px] text-zinc-500 uppercase"
          htmlFor="professionArea"
        >
          Profissão
        </Label>
        <Input
          className="rounded-md"
          id="professionArea"
          {...register('professionArea')}
          type="text"
        />
        {errors.professionArea ? (
          <p className="text-destructive pl-2 text-sm">
            {errors.professionArea.message}
          </p>
        ) : null}
      </div>

      {/* IDIOMA NATIVO */}
      <div className="space-y-1">
        <Label
          className="text-xs tracking-[0.24px] text-zinc-500 uppercase"
          htmlFor="nativeLanguage"
        >
          Idioma Nativo
        </Label>
        <Input
          className="rounded-md"
          id="nativeLanguage"
          {...register('nativeLanguage')}
          type="text"
        />
        {errors.nativeLanguage ? (
          <p className="text-destructive pl-2 text-sm">
            {errors.nativeLanguage.message}
          </p>
        ) : null}
      </div>
    </form>
  )
}
