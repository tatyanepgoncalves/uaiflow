import { z } from "zod"

export const forgotPasswordFormSchema = z.object({
  email: z.string().email('Digite um endereço de e-mail válido.'),
})

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordFormSchema>
