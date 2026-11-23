import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from '@/components/ui/toast'
import { getPasswordCriteria } from '@/lib/get-password-criteria'
import type { UpdateUserPasswordFormData } from '@/schemas/users/update-user-schema'
import { updateUserPasswordSchema } from '@/schemas/users/update-user-schema'
import { getUser } from '@/services/auth-service'
import { updateUserPassword } from '@/services/user-service'

export default function usePasswordUser() {
  const [isUpdate, setIsUpdate] = useState(false)
  const router = useRouter()

  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const handleStartUpdate = useCallback(() => setIsUpdate(true), [])
  const toggleShowNew = useCallback(() => setShowNew((current) => !current), [])
  const toggleShowConfirm = useCallback(
    () => setShowConfirm((current) => !current),
    []
  )

  const form = useForm<UpdateUserPasswordFormData>({
    defaultValues: {
      confirmPassword: '',
      password: '',
    },
    mode: 'onChange',
    resolver: zodResolver(updateUserPasswordSchema),
  })
  const newPassword = form.watch('password') ?? ''
  const passwordCriteria = getPasswordCriteria(newPassword)
  const passedCriteriaCount =
    Object.values(passwordCriteria).filter(Boolean).length

  // Busca os dados do usuário logado
  const {
    data: userAuth,
    isLoading: isLoadingUserAuth,
    isError: isErrorUserAuth,
  } = useQuery({
    queryFn: () => getUser(),
    queryKey: ['user'],
  })

  const handleCancel = () => {
    form.reset()
    setIsUpdate(false)
  }

  // Sincroniza o formulário assim que os dados do usuário forem carregados
  useEffect(() => {
    if (userAuth) {
      form.reset()
    }
  }, [userAuth, form])

  async function onUpdate(data: UpdateUserPasswordFormData) {
    if (!userAuth?.id) {
      toast.add({
        description: 'Não foi possível identificar a conta. Tente novamente.',
        title: 'Erro ao atualizar senha.',
        type: 'error',
      })
      return null
    }

    try {
      const response = await updateUserPassword(userAuth.id, data)

      if (!response.success) {
        toast.add({
          description: response.error,
          title: 'Erro ao atualizar senha.',
          type: 'error',
        })
        return
      }

      toast.add({
        description: response.message || 'Senha atualizada com sucesso!',
        title: 'Senha atualizada!',
        type: 'success',
      })

      router.refresh()
      form.reset()
      setIsUpdate(false)
    } catch (caughtError: unknown) {
      toast.add({
        description:
          caughtError instanceof Error
            ? caughtError.message
            : 'Tente novamente em instantes.',
        title: 'Erro inesperado',
        type: 'error',
      })
    }
  }

  return {
    form,
    handleCancel,
    handleStartUpdate,
    isErrorUserAuth,
    isLoadingUserAuth,
    isUpdate,
    newPassword,
    onUpdate,
    passedCriteriaCount,
    showConfirm,
    showNew,
    toggleShowConfirm,
    toggleShowNew,
    userAuth,
  }
}
