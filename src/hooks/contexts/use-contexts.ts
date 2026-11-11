import { useQuery } from '@tanstack/react-query'
import { getUserContext } from '@/services/user-context-service'
import type { UserContext } from '@/types/user-context'

export default function useContexts(userId: string) {
  const {
    data: userContexts = [],
    isLoading: isLoadingUserContexts,
    isError: isErrorUserContexts,
  } = useQuery<UserContext[]>({
    enabled: !!userId,
    queryFn: () => getUserContext(userId),
    queryKey: ['userContexts', userId],
  })

  

  return {
    isErrorUserContexts,
    isLoadingUserContexts,
    userContexts,
  }
}
