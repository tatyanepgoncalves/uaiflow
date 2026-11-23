import { useQuery } from '@tanstack/react-query'
import { getUserContext } from '@/services/user-context-service'
import type { UserContext } from '@/types/user-context'

export default function useContexts(userSlug: string) {
  const {
    data: userContexts = [],
    isLoading: isLoadingUserContexts,
    isError: isErrorUserContexts,
    refetch: refetchUserContexts,
  } = useQuery<UserContext[]>({
    enabled: !!userSlug,
    queryFn: () => getUserContext(userSlug),
    queryKey: ['userContexts', userSlug],
  })

  return {
    isErrorUserContexts,
    isLoadingUserContexts,
    userContexts,
    refetchUserContexts,
  }
}
