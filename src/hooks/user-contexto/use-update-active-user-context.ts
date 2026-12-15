import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from '@/components/ui/toast'
import { updateActiveUserContext } from '@/services/user-context-service'

export default function useUpdateActiveUserContext(slug: string) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (isActive: boolean) => updateActiveUserContext(slug, isActive),
    onError: (error: unknown) => {
      toast.add({
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível ativar/desativar o contexto.',
        title: 'Erro ao atualizar',
        type: 'error',
      })
    },
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Contexto ativado/desativado com sucesso.',
        title: 'Atualizado!',
        type: 'success',
      })

      queryClient.invalidateQueries({ queryKey: ['user-contexts'] })

      queryClient.invalidateQueries({ queryKey: ['user-context', slug] })
    },
  })

  return {
    isUpdating: mutation.isPending,
    updateContext: mutation.mutateAsync,
  }
}
