import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from '@/components/ui/toast'
import { deleteLanguage } from '@/services/languages-service'

export default function UseDeleteLanguage(slug: string) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: () => deleteLanguage(slug),
    onSuccess: (res) => {
      toast.add({
        title: res.message,
        type: 'success',
      })
      queryClient.invalidateQueries({ queryKey: ['languages'] })

      queryClient.invalidateQueries({ queryKey: ['languages', slug] })
    },
    onError: (error) => {
      toast.add({
        description: error.message || 'Erro ao excluir idioma',
        title: 'Erro ao excluir idioma',
        type: 'error',
      })
    },
  })

  return {
    mutation,
  }
}
