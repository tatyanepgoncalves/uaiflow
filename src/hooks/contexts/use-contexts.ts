import { useQuery } from '@tanstack/react-query'
import { getUserContext } from '@/services/user-context-service'
import type { UserContext } from '@/types/types'

export default function useContexts(userId: string) {
  const {
    data: userContexts = [],
    isLoading: isLoadingUserContexts,
    isError: isErrorUserContexts,
  } = useQuery<UserContext[]>({
    enabled: Boolean(userId && userId.trim() !== ''),
    queryFn: async () => {
      const contexts: unknown = await getUserContext(userId)

      if (!Array.isArray(contexts)) {
        throw new Error('A resposta de contextos não está no formato esperado.')
      }

      return contexts
    },
    queryKey: ['userContexts', userId],
  })

   return {
    isErrorUserContexts,
    isLoadingUserContexts,
    userContexts,
  }
}
