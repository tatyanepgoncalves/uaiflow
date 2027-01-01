import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import {
  deleteUserContext,
  getUserContextBySlugDetails,
} from '@/services/user-context-service'

export default function useUserContextDetails(slug: string) {
  const queryClient = useQueryClient()
  const router = useRouter()

  // Busca contexto pelo slug
  const {
    data: userContext,
    isLoading: isLoadingUserContext,
    isError: isErrorUserContext,
  } = useQuery({
    enabled: !!slug,
    queryFn: () => getUserContextBySlugDetails(slug),
    queryKey: ['user-context', slug],
  })

  const refetchUserContext = () =>
    queryClient.refetchQueries({
      exact: true,
      queryKey: ['user-context', slug],
    })

  // Exclui contexto pelo slug
  const deleteMutation = useMutation({
    mutationFn: () => deleteUserContext(slug),
    onError: (error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao deletar contextos de estudo de idioma.'

      toast.add({
        description: message,
        title: 'Falha ao deletar contexto',
        type: 'error',
      })
    },
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Contexto deletado com sucesso!',
        title: 'Sucesso',
        type: 'success',
      })
    },
  })

  const handleDelete = async () => {
    await deleteMutation.mutateAsync()
    router.push('/contextos')
  }

  return {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext: userContext?.context,
    slug,
    handleDelete,
    deleteMutation,
    isDeleting: deleteMutation.isPending,
  }
}
