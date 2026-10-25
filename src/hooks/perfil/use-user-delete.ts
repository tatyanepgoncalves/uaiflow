import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from '@/components/ui/toast'
import { useAuth } from '@/context/auth-context'
import { removeToken } from '@/services/auth-service'
import { deleteUser } from '@/services/user-service'
import type { User } from '@/types/user'

interface UseUserDeleteProps {
  // Opcional: notifica o componente pai após a exclusão da própria conta.
  onSuccess?: () => void
  user: User | null
}

export default function useUserDelete({ onSuccess, user }: UseUserDeleteProps) {
  const { clearSession } = useAuth()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDelete = () => {
    setIsOpen(true)
  }

  const handleCancel = () => {
    setIsOpen(false)
  }

  const onDelete = async () => {
    if (!user?.id) {
      toast.add({
        description: 'Insira um usuário válido para excluir.',
        title: 'Usuário inválido ou não encontrado',
        type: 'error',
      })
      return
    }

    try {
      setIsSubmitting(true)
      const response = await deleteUser()
      let tokenRemovalFailed = false

      try {
        await removeToken()
      } catch (error: unknown) {
        tokenRemovalFailed = true
        console.error('Erro ao remover o cookie de autenticação:', error)
      }

      clearSession()
      setIsOpen(false)
      onSuccess?.()
      router.replace('/')

      if (tokenRemovalFailed) {
        toast.add({
          description:
            'A conta foi excluída, mas não foi possível remover o cookie de autenticação do servidor.',
          title: 'Falha ao limpar a sessão',
          type: 'error',
        })
      } else {
        toast.add({
          description:
            response.message || `Usuário ${user.name} excluído com sucesso!`,
          title: 'Usuário excluído com sucesso!',
          type: 'success',
        })
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Erro ao excluir usuário.'

      toast.add({
        description: errorMessage,
        title: 'Erro ao excluir usuário',
        type: 'error',
      })
      console.error('Erro ao excluir usuário:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    handleCancel,
    handleDelete,
    isOpen,
    isSubmitting,
    onDelete,
    setIsOpen,
  }
}
