import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { ResetPasswordPayload } from '@/schemas/auth/reset-schema'
import { resetPassword } from '@/services/auth-service'

export function useResetPassword() {
  const router = useRouter()

  return useMutation({
    mutationFn: (payload: ResetPasswordPayload) => resetPassword(payload),
    onError: (error: unknown) => {
      const message =
        error instanceof AxiosError
          ? error.response?.data?.message || 'Token inválido ou expirado.'
          : 'Erro inesperado ao redefinir a senha.'

      toast.add({
        description: message,
        title: 'Erro na redefinição',
        type: 'error',
      })
    },
    onSuccess: (data) => {
      toast.add({
        description:
          data.message || 'Senha redefinida com sucesso! Faça login.',
        title: 'Tudo certo!',
        type: 'success',
      })

      router.push('/?auth=entrar')
    },
  })
}
