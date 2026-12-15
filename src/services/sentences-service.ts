import { api } from '@/lib/axios'
import type { CreateSentenceData } from '@/schemas/sentence-schema'
import type { RateSentenceData } from '@/schemas/sentences/rate-sentence-schema'
import type { Sentences } from '@/types/sentences'
import { getToken } from './auth-service'

type CreateSentenceResult =
  | { error: string; success: false }
  | { evaluation: Sentences; message?: string; success: true }

export async function createSentence(
  slug: string,
  data: CreateSentenceData
): Promise<CreateSentenceResult> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post<{
    evaluation?: Sentences | null
    message?: string
  }>(`/sentences/${encodeURIComponent(slug)}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { evaluation, message } = response.data

  if (!evaluation) {
    return {
      error: 'Servidor não teve o retorno esperado.',
      success: false,
    }
  }

  return { evaluation, message, success: true }
}

export async function getSentenceCorrection(sentenceId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get<{
    correction?: Sentences | null
    message?: string
  }>(`/sentences/correction/${sentenceId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { message, correction } = response.data

  return { correction: correction ?? null, message: message ?? '' }
}

export async function rateSentence(sentenceId: string, data: RateSentenceData) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post<{
    message?: string
    rating: RateSentenceData['rating']
    srsUpdate?: unknown
  }>(`/sentences/${encodeURIComponent(sentenceId)}/rating`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { rating, message, srsUpdate } = response.data

  return { rating, message, srsUpdate, success: true }
}
