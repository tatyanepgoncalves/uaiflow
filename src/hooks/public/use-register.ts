import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import type z from 'zod'
import { toast } from '@/components/ui/toast'
import { useAuth } from '@/context/auth-context'
import {
  getRegisterErrorMessage,
  showRegisterError,
} from '@/helpers/register-helpers'
import type { RegisterFormData } from '@/schemas/auth/register-schema'
import { registerSchema } from '@/schemas/auth/register-schema'
import { registerUser } from '@/services/auth-service'

export default function useRegister() {
  const router = useRouter()
  const { login } = useAuth()

  const form = useForm<z.input<typeof registerSchema>, RegisterFormData>({
    defaultValues: {
      confirmPassword: '',
      email: '',
      name: '',
      nativeLanguage: 'Português',
      password: '',
      professionArea: '',
      role: 'MEMBER',
    },
    resolver: zodResolver(registerSchema),
  })

  async function onSubmit(data: RegisterFormData) {
    const payload = {
      ...data,
    }

    try {
      // EXECUTA O CADASTRO NA SERVER ACTION
      const response = await registerUser(payload)

      // Se a resposta for de erro ou o cadastro falhar
      // biome-ignore lint/suspicious/noUnnecessaryConditions: it's necessary
      if (!response?.success || response.error) {
        const errorMessage =
          // biome-ignore lint/suspicious/noUnnecessaryConditions: it's necessary
          response?.error ||
          // biome-ignore lint/suspicious/noUnnecessaryConditions: it's necessary
          response?.message ||
          'Não foi possível criar a conta.'

        showRegisterError(errorMessage)
        return
      }

      const { user, token, message } = response

      // Atualiza o contexto de autenticação do cliente
      if (!(token && user)) {
        showRegisterError(message || 'Resposta ou token inválido do servidor.')
        return
      }

      login(user, token)

      toast.add({
        description: message || 'Conta criada com sucesso!',
        title: `Bem-vindo, ${user.name}!`,
        type: 'success',
      })

      form.reset()
      router.push('/contexto')

      // biome-ignore lint/suspicious/noExplicitAny: it's necessary
    } catch (error: any) {
      showRegisterError(getRegisterErrorMessage(error))
    }
  }

  return {
    form,
    onSubmit,
  }
}
