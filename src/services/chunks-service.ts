import { api } from '@/lib/axios'
import type { GetChunksFilter } from '@/schemas/chunks/get-chunks-schema'
import type { Chunks } from '@/types/chunks'
import { getToken } from './auth-service'

export async function getChunks(
  userContextId: string,
  filters?: GetChunksFilter
): Promise<Chunks[] | null> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  // Limpa filtros vazios ou indefinidos para não poluir a URL de requisição
  const cleanedParams = filters
    ? Object.fromEntries(
        Object.entries(filters).filter(
          ([_, value]) => value !== undefined && value !== ''
        )
      )
    : {}

  const response = await api.get(`/chunks/${userContextId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: cleanedParams,
  })

  const result = response.data?.chunks ?? response.data

  return result
}
