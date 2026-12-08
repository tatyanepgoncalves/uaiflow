import { api } from '@/lib/axios'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import type { UpdateUserContextBodyData } from '@/schemas/user-contexto/update-user-context'
import { getToken } from './auth-service'

export async function getUserContext(userSlug: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/contexts/${userSlug}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = response.data?.contexts || response.data

  return result
}

export async function getUserContextBySlugDetails(slug: string) {
  try {
    const token = await getToken()

    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }

    const response = await api.get(`/context/${slug}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const result = response.data?.context || response.data

    return result
  } catch (error) {
    throw new Error('Erro ao carregar detalhes do contexto.', { cause: error })
  }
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
  languageSlug: string,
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
      languageSlug: languageSlug || data.languageSlug,
    },
  })

  const { message, context } = response.data

  return { message, context }
}

export async function updateUserContext(
  slug: string,
  body: UpdateUserContextBodyData
) {
  try {
    const token = await getToken()

    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }

    const response = await api.patch(
      `/context/${encodeURIComponent(slug)}`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const { context, message } = response.data
    return { context, message }
  } catch (error) {
    throw new Error('Erro ao atualizar o contexto do usuário.', {
      cause: error,
    })
  }
}

export async function updateActiveUserContext(slug: string, isActive: boolean) {
  try {
    const token = await getToken()

    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }

    const response = await api.patch(
      `/context/${encodeURIComponent(slug)}/active`,
      { isActive },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const { context, message } = response.data
    return { context, message }
  } catch (error) {
    throw new Error('Erro ao atualizar o contexto do usuário.', {
      cause: error,
    })
  }
}

export async function deleteUserContext(slug: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.delete(`/context/${slug}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return response.data
}
