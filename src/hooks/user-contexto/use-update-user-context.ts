import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { UpdateUserContextBodyData } from '@/schemas/user-contexto/update-user-context'
import { updateUserContext } from '@/services/user-context-service'

export default function useUpdateUserContext(slug: string) {
  const queryClient = useQueryClient()
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: (body: UpdateUserContextBodyData) =>
      updateUserContext(slug, body),
    onError: (error: unknown) => {
      toast.add({
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível atualizar o contexto.',
        title: 'Erro ao atualizar',
        type: 'error',
      })

      console.log('Erro em atualizar contexto: ', error)
    },
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Contexto atualizado com sucesso.',
        title: 'Atualizado!',
        type: 'success',
      })

      queryClient.invalidateQueries({ queryKey: ['user-contexts'] })

      const newSlug: string | undefined = res.context?.slug

      if (newSlug && newSlug !== slug) {
        queryClient.removeQueries({ queryKey: ['user-context', slug] })
        router.replace(`/contextos/${encodeURIComponent(newSlug)}`)
        return
      }

      queryClient.invalidateQueries({ queryKey: ['user-context', slug] })
      if (newSlug) {
        queryClient.invalidateQueries({ queryKey: ['user-context', newSlug] })
      }
    },
  })

  return {
    isUpdating: mutation.isPending,
    updateContext: mutation.mutateAsync,
  }
}
