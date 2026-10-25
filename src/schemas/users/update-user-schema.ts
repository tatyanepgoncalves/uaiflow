import { z } from 'zod'
import { getPasswordCriteria } from '@/lib/get-password-criteria'

export const updateUserSchema = z.object({
  email: z.string().email('Insira um e-mail válido').optional(),
  name: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres').optional(),
  nativeLanguage: z.string().optional(),
  professionArea: z
    .union([z.string().min(2), z.array(z.string().min(2))])
    .optional(),
})

export type UpdateUserFormData = z.infer<typeof updateUserSchema>

export const updateUserPasswordSchema = z
  .object({
    confirmPassword: z.string().min(1, 'Confirme sua nova senha.'),
    password: z.string().superRefine((password, ctx) => {
      const criteria = getPasswordCriteria(password)

      if (!criteria.hasMinLength) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'A senha deve ter no mínimo 8 caracteres.',
        })
      }

      if (!criteria.hasSpecialChar) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'A senha deve conter ao menos 1 caractere especial.',
        })
      }

      if (!criteria.hasUpperCase) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'A senha deve conter ao menos 1 letra maiúscula.',
        })
      }

      if (!criteria.hasNumber) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'A senha deve conter ao menos 1 número.',
        })
      }
    }),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'As senhas não coincidem.',
        path: ['confirmPassword'],
      })
    }
  })

export type UpdateUserPasswordFormData = z.infer<
  typeof updateUserPasswordSchema
>
