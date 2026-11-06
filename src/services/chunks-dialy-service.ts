import { api } from '@/lib/axios'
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
