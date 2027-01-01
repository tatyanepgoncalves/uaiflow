'use server'

import { isAxiosError } from 'axios'
import { cookies } from 'next/headers'
import { api, COOKIE_NAME, COOKIE_STATUS } from '@/lib/axios'
import type { LoginFormData } from '@/schemas/auth/login-schema'
import type { RegisterFormData } from '@/schemas/auth/register-schema'
import type { ResetPasswordPayload } from '@/schemas/auth/reset-schema'

export async function getToken(): Promise<string | undefined> {
  const cookieStore = await cookies()
  return cookieStore.get(COOKIE_NAME)?.value
}

export async function setToken(token: string) {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  })
}

// Busca informações do usuário logado
export async function getUser() {
  try {
    const token = await getToken()

    if (!token) {
      return null
    }

    const response = await api.get('/users/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const result = response.data?.user || response.data

    return result
  } catch (error) {
    console.error('Erro ao buscar informações do usuário:', error)
    return null
  }
}

// Logout usuário
export async function handleSignOut() {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value

  if (token) {
    try {
      await api.post(
        '/logout',
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
    } catch {
      // Se o token já foi invalidado/expirado no servidor, segue para limpar o cookie local.
    }
  }

  await removeToken()
}

// Remove o token
export async function removeToken() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
  cookieStore.delete(COOKIE_STATUS)
}

// Cadastra o usuário
// Cadastra o usuário
export async function registerUser(data: RegisterFormData) {
  try {
    const { confirmPassword, ...payload } = data
    const response = await api.post('/users', payload)
    const { user, token, message } = response.data

    if (!user) {
      return {
        error: 'Servidor não retornou dados do usuário.',
        message: undefined,
        success: false,
        token: null,
        user: null,
      }
    }

    if (token) {
      await setToken(token)
    }

    return {
      error: undefined,
      message,
      success: true,
      token: token || null,
      user,
    }
  } catch (error) {
    if (isAxiosError(error)) {
      const responseData = error.response?.data as
        | { error?: string; message?: string }
        | undefined

      const apiMessage =
        responseData?.message ||
        responseData?.error ||
        error.message ||
        'Não foi possível concluir o cadastro.'

      return {
        error: apiMessage,
        message: apiMessage,
        success: false,
        token: null,
        user: null,
      }
    }

    if (error && typeof error === 'object') {
      const errObj = error as {
        message?: string
        response?: { data?: { error?: string; message?: string } }
      }
      const extracted =
        errObj.response?.data?.message ||
        errObj.response?.data?.error ||
        errObj.message

      if (extracted) {
        return {
          error: extracted,
          message: extracted,
          success: false,
          token: null,
          user: null,
        }
      }
    }

    return {
      error: 'Ocorreu um erro inesperado ao realizar o cadastro.',
      message: undefined,
      success: false,
      token: null,
      user: null,
    }
  }
}

// Loga usuário
export async function loginUser(data: LoginFormData) {
  try {
    const response = await api.post('/session', data)
    const { user, token, message, error } = response.data

    if (!(user && token)) {
      return {
        error: error || 'Resposta ou token inválido do servidor.',
        success: false,
      }
    }

    await setToken(token)

    return { error: undefined, message, success: true, token, user }
  } catch (error) {
    if (isAxiosError(error)) {
      const messageData = error.response?.data as
        | { message?: string; error?: string }
        | undefined
      const apiMessage =
        messageData?.message ||
        messageData?.error ||
        (error.response?.status === 401
          ? 'E-mail ou senha inválidos.'
          : 'Erro na comunicação com o servidor.')

      return {
        error: apiMessage,
        success: false,
      }
    }

    const fallbackMessage =
      error instanceof Error && error.message
        ? error.message
        : 'Ocorreu um erro inesperado ao realizar o login.'

    return {
      error: fallbackMessage,
      success: false,
    }
  }
}

// Solicitação de redefinição de senha
export async function forgotPassword(email: string) {
  const response = await api.post<{ message: string }>(
    '/auth/forgot-password',
    {
      email,
    }
  )
  return response.data
}

// Redefine a senha
export async function resetPassword(data: ResetPasswordPayload) {
  const response = await api.patch('/auth/reset-password', data)
  const { message } = response.data

  return { message, success: true }
}
