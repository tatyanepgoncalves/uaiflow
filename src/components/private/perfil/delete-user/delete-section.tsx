'use client'

import useUserDelete from '@/hooks/perfil/use-user-delete'
import type { User } from '@/types/user'
import type { UserContext } from '@/types/user-context'
import DialogDelete from './dialog-delete'
import MessageAlert from './message-alert'

interface DeleteSectionProps {
  onSuccess?: () => void
  user: User | null
  userContext: UserContext
}

export default function DeleteSection({
  user,
  userContext,
  onSuccess,
}: DeleteSectionProps) {
  const {
    handleCancel,
    handleDelete,
    isOpen,
    isSubmitting,
    onDelete,
    setIsOpen,
  } = useUserDelete({ onSuccess, user })

  return (
    <div>
      <DialogDelete
        handleCancel={handleCancel}
        isOpen={isOpen}
        isSubmitting={isSubmitting}
        onDelete={onDelete}
        setIsOpen={setIsOpen}
        user={user}
      />

      <MessageAlert handleDelete={handleDelete} userContext={userContext} />
    </div>
  )
}
