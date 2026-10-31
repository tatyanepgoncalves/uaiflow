import { useQuery } from '@tanstack/react-query'
import { getUserContextByIdDetails } from '@/services/user-context-service'

export default function useUserContextDetails(userContextId: string) {
  const {
    data: userContext,
    isLoading: isLoadingUserContext,
    isError: isErrorUserContext,
    refetch: refetchUserContext,
  } = useQuery({
    enabled: Boolean(userContextId && userContextId.trim() !== ''),
    queryFn: () => getUserContextByIdDetails(userContextId),
    queryKey: ['user-context', userContextId],
  })

  return {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext,
  }
}
