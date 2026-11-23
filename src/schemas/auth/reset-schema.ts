import { z } from 'zod'

export const resetPasswordFormSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, 'A nova senha deve ter no mínimo 8 caracteres.'),
    confirmPassword: z
      .string()
      .min(8, 'A confirmação de senha deve ter no mínimo 8 caracteres.'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  })

export type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>

export interface ResetPasswordPayload {
  newPassword: string
  token: string
}
