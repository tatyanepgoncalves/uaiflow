'use client'

import ContextDetailDropdown from '@/components/dropdown/context-detail-dropdown'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'

interface ContextActionsMenuProps {
  slug: string
  title: string
}

/**
 * Menu ⋮ do contexto. Reaproveita o ContextDetailDropdown (com o AlertDialog
 * de exclusão FORA do menu) e a mutation de exclusão que já existem no projeto.
 */
export function ContextActionsMenu({ slug, title }: ContextActionsMenuProps) {
  const { handleDelete, isDeleting } = useUserContextDetails(slug)

  return (
    <ContextDetailDropdown
      handleDelete={handleDelete}
      isDeleting={isDeleting}
      slug={slug}
      title={title}
    />
  )
}
