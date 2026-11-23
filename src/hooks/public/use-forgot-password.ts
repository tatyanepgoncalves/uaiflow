import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from '@/components/ui/toast'
import type { ForgotPasswordFormData } from '@/schemas/auth/forgot-password-schema'
import { forgotPasswordFormSchema } from '@/schemas/auth/forgot-password-schema'
import { forgotPassword } from '@/services/auth-service'

export function useForgotPassword() {
  const [emailSent, setEmailSent] = useState(false)

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: {
      email: '',
    },
  })

  const mutation = useMutation({
    mutationFn: (data: ForgotPasswordFormData) => forgotPassword(data.email),
    onError: (error: unknown) => {
      const message =
        error instanceof AxiosError
          ? error.response?.data?.message || 'Não foi possível enviar o e-mail.'
          : 'Erro inesperado ao solicitar recuperação.'

      toast.add({
        description: message,
        title: 'Erro',
        type: 'error',
      })
    },
    onSuccess: (data) => {
      setEmailSent(true)
      toast.add({
        description: data.message,
        title: 'Solicitação enviada',
        type: 'success',
      })
    },
  })

  function onSubmit(data: ForgotPasswordFormData) {
    mutation.mutate(data)
  }

  return {
    emailSent,
    form,
    isPending: mutation.isPending,
    onSubmit,
    resetSentState: () => setEmailSent(false),
  }
}
