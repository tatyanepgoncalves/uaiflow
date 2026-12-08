'use client'

import { useCallback } from 'react'
import useDashboard from '@/components/private/dashboard/hooks/use-dashboard'
import useUserDelete from '@/hooks/perfil/use-user-delete'
import type { User } from '@/types/user'
import type { UserContext } from '@/types/user-context'
import DialogDelete from './dialog-delete'
import MessageAlert from './message-alert'

interface DeleteSectionProps {
  onSuccess?: () => void
  user: User
  userContext: UserContext
}

export default function DeleteSection({ user, onSuccess }: DeleteSectionProps) {
  const { selectedContext } = useDashboard(user.slug)
  const { mutation } = useUserDelete({ onSuccess, user })

  const handleDelete = useCallback(() => mutation.mutate(), [mutation])

  return (
    <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
      <MessageAlert userContext={selectedContext} />
      <DialogDelete
        handleDelete={handleDelete}
        isDeleting={mutation.isPending}
        user={user}
      />
    </div>
  )
}
