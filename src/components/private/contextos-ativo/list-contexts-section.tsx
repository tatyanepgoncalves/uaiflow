'use client'

import useContexts from '@/hooks/contexts/use-contexts'
import useListContexts from '@/hooks/contexts/use-list-contexts'
import ListEmpty from './list-empty'

interface ListContextsSectionProps {
  userId: string
}

export default function ListContextsSection({
  userId,
}: ListContextsSectionProps) {
  const { userContexts, isLoadingUserContexts } = useContexts(userId)
  const { listContexts } = useListContexts({ contexts: userContexts })

  return (
    <>
      {!isLoadingUserContexts && listContexts.length > 0 && (
        <ListEmpty userContext={listContexts[0]} />
      )}
    </>
  )
}
