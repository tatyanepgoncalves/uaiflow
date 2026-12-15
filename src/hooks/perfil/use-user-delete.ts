import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import { useAuth } from '@/context/auth-context'
import { removeToken } from '@/services/auth-service'
import { deleteUser } from '@/services/user-service'
import type { User } from '@/types/user'

interface UseUserDeleteProps {
  // Opcional: notifica o componente pai após a exclusão da própria conta.
  onSuccess?: () => void
  user: User
}

export default function useUserDelete({ onSuccess, user }: UseUserDeleteProps) {
  const router = useRouter()
  const { clearSession } = useAuth()
  const mutation = useMutation({
    mutationFn: () => deleteUser(),
    onSuccess: async (res) => {
      let sessionCleanupFailed = false

      try {
        await removeToken()
      } catch (error) {
        sessionCleanupFailed = true
        console.error('Erro ao remover o cookie de autenticação:', error)
      }

      clearSession()

      toast.add({
        description:
          res.message || `${user.name}, sua conta foi excluída com sucesso!`,
        title: 'Conta excluída com sucesso!',
        type: 'success',
      })

      if (sessionCleanupFailed) {
        toast.add({
          description:
            'Não foi possível limpar o cookie de autenticação. Faça login novamente se a sessão continuar ativa.',
          title: 'Falha ao limpar a sessão',
          type: 'error',
        })
      }

      onSuccess?.()
      router.replace('/')
    },
    onError: (error) => {
      toast.add({
        description: 'Ocorreu um erro ao tentar excluir sua conta.',
        title: 'Erro ao excluir conta!',
        type: 'error',
      })

      console.error('Erro ao excluir conta:', error)
    },
  })

  return {
    mutation,
  }
}
