import { api } from '@/lib/axios'
import type { CreateAIChunksFormData } from '@/schemas/chunks-daily-schema'
import { getToken } from './auth-service'

export async function getDailyChunks(userContextId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/chunks/daily/${userContextId}/practice`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunks, message } = response.data

  return {
    chunks,
    message,
  }
}

export async function createDailyChunks(
  userContextId: string,
  data: CreateAIChunksFormData
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(
    `/chunks/daily/${userContextId}/create`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const { chunks, message } = response.data

  return {
    chunks,
    message,
  }
}
