import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import { deleteUserContext } from '@/services/user-context-service'

export default function useDeleteUserContext(slug: string) {
  const queryClient = useQueryClient()
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: () => deleteUserContext(slug),
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Contexto de estudos excluído com sucesso.',
        title: 'Contexto de estudos excluído com sucesso.',
        type: 'success',
      })
      queryClient.invalidateQueries({ queryKey: ['user-contexts'] })

      queryClient.invalidateQueries({ queryKey: ['user-context', slug] })

      router.push('/contextos')
    },
    onError: (error) => {
      toast.add({
        description: error.message || 'Erro ao excluir contexto de estudos.',
        title: 'Erro ao excluir contexto de estudos.',
        type: 'error',
      })

      console.log(error)
    },
  })

  return {
    mutation,
  }
}
