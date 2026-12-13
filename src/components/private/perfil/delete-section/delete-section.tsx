'use client'

import { useCallback } from 'react'
import DialogDelete from '@/components/dialogs/delete-user/dialog-delete'
import MessageAlert from '@/components/private/perfil/delete-section/message-alert'
import useDashboard from '@/hooks/dashboard/use-dashboard'
import useUserDelete from '@/hooks/perfil/use-user-delete'
import type { User } from '@/types/user'

interface DeleteSectionProps {
  onSuccess?: () => void
  user: User
}

export default function DeleteSection({ user, onSuccess }: DeleteSectionProps) {
  const { selectedContext } = useDashboard(user.slug)
  const { mutation } = useUserDelete({ onSuccess, user })

  const handleDelete = useCallback(() => mutation.mutate(), [mutation])

  return (
    <div className="border-destructive/30 bg-destructive/4 dark:bg-destructive/6 flex w-full flex-col gap-5 rounded-2xl border p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
      <MessageAlert userContext={selectedContext} />
      <div className="w-full shrink-0 lg:w-auto">
        <DialogDelete
          handleDelete={handleDelete}
          isDeleting={mutation.isPending}
          user={user}
        />
      </div>
    </div>
  )
}
