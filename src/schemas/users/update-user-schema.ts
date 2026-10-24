import { z } from 'zod'

export const updateUserSchema = z.object({
  email: z.string().email('Insira um e-mail válido').optional(),
  name: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres').optional(),
  nativeLanguage: z.string().optional(),
  professionArea: z
    .union([z.string().min(2), z.array(z.string().min(2))])
    .optional(),
})

export type UpdateUserFormData = z.infer<typeof updateUserSchema>
