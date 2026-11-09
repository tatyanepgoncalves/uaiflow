// services/user-objectives-service.ts
import { api } from '@/lib/axios'
import type {
  CreateUserObjectivesBody,
  ListUserObjectivesFilters,
} from '@/schemas/user-objectives-schema' // Ou o caminho correspondente do schema zod no front
import { getToken } from './auth-service'

export async function getUserObjectives(
  userContextId: string,
  filters?: ListUserObjectivesFilters
) {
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

  const response = await api.get(`/user-objectives/${userContextId}`, {
    headers: { Authorization: `Bearer ${token}` },
    params: cleanedParams,
  })

  const { message, objectives } = response.data

  return { message, objectives }
}

export async function listUserObjectives(
  userContextId: string,
  type?: 'GOAL' | 'DIFFICULTY',
  status?: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED'
) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const params = new URLSearchParams()
  if (type) {
    params.append('type', type)
  }
  if (status) {
    params.append('status', status)
  }

  const response = await api.get(
    `/user-objectives/${userContextId}?${params.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  )

  const { message, objectives } = response.data

  return { message, objectives }
}

export async function createUserObjective(
  userContextId: string,
  data: CreateUserObjectivesBody
) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(`/user-objectives/${userContextId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const { message, objective } = response.data

  return { message, objective }
}
