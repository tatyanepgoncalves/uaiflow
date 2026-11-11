import { useQuery } from '@tanstack/react-query'
import { getUserContextBySlugDetails } from '@/services/user-context-service'

export default function useUserContextDetails(userContextSlug: string) {
  const {
    data: userContext,
    isLoading: isLoadingUserContext,
    isError: isErrorUserContext,
    refetch: refetchUserContext,
  } = useQuery({
    enabled: !!userContextSlug,
    queryFn: () => getUserContextBySlugDetails(userContextSlug),
    queryKey: ['user-context', userContextSlug],
  })

  return {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext,
  }
}
