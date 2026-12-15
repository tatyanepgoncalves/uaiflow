import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from '@/components/ui/toast'
import type {
  CreateUserObjectivesBody,
  UpdateUserObjectiveBody,
} from '@/schemas/user-objectives-schema'
import {
  createUserObjective,
  deleteUserObjective,
  listUserObjectives,
  updateUserObjective,
} from '@/services/objectives-service'

interface UseUserObjectivesProps {
  userContextSlug: string
}

export function useUserObjectives({ userContextSlug }: UseUserObjectivesProps) {
  const queryClient = useQueryClient()

  const [type, setType] = useState<'GOAL' | 'DIFFICULTY' | undefined>(undefined)
  const [status, setStatus] = useState<
    'ACTIVE' | 'RESOLVED' | 'ARCHIVED' | undefined
  >(undefined)

  // Lista dificuldades/objetivos
  const {
    data: objectivesData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    enabled: !!userContextSlug,
    queryFn: () => listUserObjectives(userContextSlug),
    queryKey: ['user-objectives', userContextSlug, type, status],
  })

  // Cria nova dificuldade/objetivo
  const createMutation = useMutation({
    mutationFn: (newObjective: CreateUserObjectivesBody) =>
      createUserObjective(userContextSlug, newObjective),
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
        queryKey: ['user-objectives', userContextSlug],
      })
    },
  })

  // Atualização (Status ou Descrição)
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserObjectiveBody }) =>
      updateUserObjective(id, data),
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : 'Erro ao atualizar objetivo.'
      toast.add({ description: message, title: 'Erro', type: 'error' })
    },
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Objetivo atualizado com sucesso.',
        title: 'Atualizado!',
        type: 'success',
      })
      queryClient.invalidateQueries({
        queryKey: ['user-objectives', userContextSlug],
      })
    },
  })

  // Exclusão
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteUserObjective(id),
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : 'Erro ao remover objetivo.'
      toast.add({ description: message, title: 'Erro', type: 'error' })
    },
    onSuccess: (res) => {
      toast.add({
        description: res.message || 'Objetivo removido com sucesso.',
        title: 'Removido!',
        type: 'success',
      })
      queryClient.invalidateQueries({
        queryKey: ['user-objectives', userContextSlug, type, status],
      })
    },
  })

  return {
    createObjective: createMutation.mutateAsync,

    deleteObjective: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isErrorObjectives: isError,
    isLoadingObjectives: isLoading,
    isUpdating: updateMutation.isPending,
    objectives: objectivesData?.objectives || [],
    refetchObjectives: refetch,
    setType,

    type,
    setStatus,
    updateObjective: updateMutation.mutateAsync,
  }
}
