import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getUserContextByIdDetails } from '@/services/user-context-service'

export default function useUserContextDetails(userContextId: string) {
  const {
    data: userContext,
    isLoading: isLoadingUserContext,
    isError: isErrorUserContext,
    refetch: refetchUserContext,
  } = useQuery({
    enabled: Boolean(userContextId && userContextId.trim() !== ''),
    placeholderData: keepPreviousData,
    queryFn: () => getUserContextByIdDetails(userContextId),
    queryKey: ['user-context'],
  })

  return {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext,
  }
}
