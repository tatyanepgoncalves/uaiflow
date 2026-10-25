import { api } from '@/lib/axios'
import type {
  UpdateUserFormData,
  UpdateUserPasswordFormData,
} from '@/schemas/users/update-user-schema'
import { getToken } from './auth-service'

export async function updateUser(id: string, data: UpdateUserFormData) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.put(`/users/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { user, message } = response.data

  if (!user) {
    return {
      error: 'Servidor não retornou dados do usuário.',
      success: false,
    }
  }

  return { message, success: true, user }
}

export async function updateUserPassword(
  id: string,
  data: UpdateUserPasswordFormData
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.put(`/users/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { user, message } = response.data

  if (!user) {
    return {
      error: 'Servidor não retornou dados do usuário.',
      success: false,
    }
  }

  return { message, success: true, user }
}

export async function deleteUser() {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.delete('/users/delete', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return response.data
}
