import { api } from '@/lib/axios'
import type { CreateSentenceData } from '@/schemas/sentence-schema'
import { getToken } from './auth-service'

export async function createSentence(slug: string, data: CreateSentenceData) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(
    `/sentences/${encodeURIComponent(slug)}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  console.log('Response:', response.data)
  const { evaluation, message } = response.data

  if (!evaluation) {
    return {
      error: 'Servidor não teve o retorno esperado.',
      success: false,
    }
  }

  return { evaluation, message, success: true }
}
