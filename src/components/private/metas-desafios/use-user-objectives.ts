import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from '@/components/ui/toast'
import type { CreateUserObjectivesBody } from '@/schemas/user-objectives-schema'
import {
  createUserObjective,
  listUserObjectives,
} from '@/services/objectives-service'

interface UseUserObjectivesProps {
  typeFilter?: 'GOAL' | 'DIFFICULTY'
  userContextId: string
}

export function useUserObjectives({
  userContextId,
  typeFilter,
}: UseUserObjectivesProps) {
  const queryClient = useQueryClient()

  const { data, isLoading, isError, refetch } = useQuery({
    enabled: !!userContextId,
    queryFn: () => listUserObjectives(userContextId as string, typeFilter),
    queryKey: ['user-objectives', userContextId, typeFilter],
  })

  const createMutation = useMutation({
    mutationFn: (newObjective: CreateUserObjectivesBody) =>
      createUserObjective(userContextId as string, newObjective),
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : 'Erro ao cadastrar objetivo.'
      toast.add({
        description: message,
        title: 'Erro',
        type: 'error',
      })
    },
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Objetivo cadastrado com sucesso.',
        title: 'Sucesso!',
        type: 'success',
      })
      queryClient.invalidateQueries({
        queryKey: ['user-objectives', userContextId],
      })
    },
  })

  return {
    createObjective: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isErrorObjectives: isError,
    isLoadingObjectives: isLoading,
    objectives: data?.objectives || [],
    refetchObjectives: refetch,
  }
}
