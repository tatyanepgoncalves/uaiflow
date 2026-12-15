import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from '@/components/ui/toast'
import { useAuth } from '@/context/auth-context'
import type { LoginFormData } from '@/schemas/auth/login-schema'
import { loginSchema } from '@/schemas/auth/login-schema'
import { loginUser } from '@/services/auth-service'

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'string') {
    return error
  }

  return 'Não foi possível efetuar o login.'
}

function showLoginError(description: string) {
  toast.add({
    type: 'error',
    title: 'Erro ao efetuar login!',
    description,
  })
}

export default function useLogin() {
  const router = useRouter()
  const { login } = useAuth()

  const form = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginFormData) {
    const payload = {
      ...data,
    }

    try {
      const response = await loginUser(payload)

      // Verifica se a Server Action retornou um erro
      // biome-ignore lint/suspicious/noUnnecessaryConditions: it's necessary
      if (!response.success || response.error) {
        throw new Error(response.error || 'Erro ao efetuar login.')
      }

      // Valida o payload de sucesso
      if (!(response.token && response.user?.id)) {
        showLoginError(response.message || 'Não foi possível efetuar o login.')
        return
      }
      const { token, user, message } = response

      // Atualiza o contexto de autenticação do cliente
      if (token && user) {
        login(user, token)
      }

      toast.add({
        type: 'success',
        title: 'Login realizado com sucesso!',
        description: message || `Bem-vindo(a) de volta, ${user.name}!`,
      })

      form.reset()
      router.push('/dashboard')
    } catch (error: unknown) {
      showLoginError(getErrorMessage(error))
    }
  }

  return {
    form,
    onSubmit,
  }
}
