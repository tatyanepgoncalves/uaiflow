import { toast } from '@/components/ui/toast'

export function getRegisterErrorMessage(error: unknown): string {
  if (error && typeof error === 'object') {
    const errObj = error as {
      data?: { error?: string; message?: string }
      message?: string
      response?: { data?: { error?: string; message?: string } }
    }

    const apiMsg =
      errObj.response?.data?.message ||
      errObj.response?.data?.error ||
      errObj.data?.message ||
      errObj.data?.error

    if (apiMsg) {
      return apiMsg
    }
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  if (typeof error === 'string' && error.trim()) {
    return error
  }

  return 'Não foi possível criar a conta. Tente novamente em instantes.'
}

export function showRegisterError(description: string) {
  toast.add({
    description,
    title: 'Erro ao realizar cadastro',
    type: 'error',
  })
}
