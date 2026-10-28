import { api } from '@/lib/axios'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import type { UserContext } from '@/types/user-context'
import { getToken } from './auth-service'

interface GetUserContextResponse {
  contexts: UserContext[]
  message: string
}

export async function getUserContext(userId: string): Promise<UserContext[]> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get<GetUserContextResponse | UserContext[]>(
    `/contexts/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const contexts = Array.isArray(response.data)
    ? response.data
    : response.data.contexts

  if (!Array.isArray(contexts)) {
    throw new Error('Resposta inválida ao buscar os contextos do usuário.')
  }

  return contexts
}

export async function getUserContextByIdDetails(userContextId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/context/${userContextId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = response.data?.context || response.data

  return result
}

export async function getChunksCount(userId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/contexts/chunks-count/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = response.data

  return result
}

export async function createUserContext(
  languageId: string,
  data: CreateUserContextBodyData
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post('/contexts', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      languageId: languageId || data.languageId,
    },
  })

  return response.data
}
