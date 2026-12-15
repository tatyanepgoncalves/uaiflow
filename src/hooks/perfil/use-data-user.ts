import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from '@/components/ui/toast'
import type { UpdateUserFormData } from '@/schemas/users/update-user-schema'
import { updateUserSchema } from '@/schemas/users/update-user-schema'
import { getUser } from '@/services/auth-service'
import { updateUser } from '@/services/user-service'

export default function useDataUser() {
  const [isUpdate, setIsUpdate] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const queryClient = useQueryClient()

  const {
    data: userAuth,
    isLoading: isLoadingUserAuth,
    isError: isErrorUserAuth,
    refetch: refetchUserAuth,
  } = useQuery({
    queryFn: () => getUser(),
    queryKey: ['user'],
  })

  const form = useForm<UpdateUserFormData>({
    defaultValues: {
      email: '',
      name: '',
      nativeLanguage: '',
      professionArea: '',
    },
    resolver: zodResolver(updateUserSchema),
  })

  const handleUpdate = () => {
    setIsUpdate((prev) => !prev)
  }

  const handleCancel = () => {
    form.reset({
      email: userAuth?.email || '',
      name: userAuth?.name || '',
      nativeLanguage: userAuth?.nativeLanguage || '',
      professionArea: userAuth?.professionArea || '',
    })
    setError(null)
    setIsUpdate(false)
  }

  useEffect(() => {
    if (userAuth) {
      form.reset({
        email: userAuth.email || '',
        name: userAuth.name || '',
        nativeLanguage: userAuth.nativeLanguage || '',
        professionArea: userAuth.professionArea || '',
      })
    }
  }, [userAuth, form])

  async function onUpdate(data: UpdateUserFormData) {
    if (!userAuth?.id) {
      return null
    }

    try {
      setError(null)

      const payload: UpdateUserFormData = {}

      if (data.name) {
        payload.name = data.name
      }
      if (data.email) {
        payload.email = data.email
      }
      if (data.nativeLanguage) {
        payload.nativeLanguage = data.nativeLanguage
      }
      if (data.professionArea) {
        payload.professionArea = data.professionArea
      }

      const response = await updateUser(userAuth.id, payload)

      if (!response.success) {
        setError(response.error ?? 'Erro ao atualizar dados.')
        toast.add({
          description: response.error,
          title: 'Erro ao atualizar dados.',
          type: 'error',
        })
        return
      }

      await queryClient.invalidateQueries({ queryKey: ['user'] })
      await refetchUserAuth()

      toast.add({
        description: response.message || 'Atualizado com sucesso!',
        title: 'Dados cadastrais atualizados!',
        type: 'success',
      })

      router.refresh()
      setIsUpdate(false)
    } catch (caughtError: unknown) {
      const caughtException = caughtError as {
        data?: { message?: string }
        message?: string
      }
      const message =
        caughtException.data?.message ||
        caughtException.message ||
        'Tente novamente em instantes.'

      setError(message)
      toast.add({
        description: message,
        title: 'Erro inesperado',
        type: 'error',
      })
    }
  }

  return {
    error,
    form,
    handleCancel,
    handleUpdate,
    isErrorUserAuth,
    isLoadingUserAuth,
    isUpdate,
    onUpdate,
    refetchUserAuth,
    setIsUpdate,
    userAuth,
  }
}
