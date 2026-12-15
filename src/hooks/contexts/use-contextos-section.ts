import { useMemo, useState } from 'react'
import useContexts from '@/hooks/contexts/use-contexts'
import useListContexts from '@/hooks/contexts/use-list-contexts'
import useModalContext from '@/hooks/contexts/use-modal-context'
import { getUniqueLanguageChunks } from '@/lib/get-unique-language-chunks'

export type ContextSort = 'updated' | 'name' | 'chunks'

interface useContextosSectionProps {
  userSlug: string
}

export default function useContextosSection({
  userSlug,
}: useContextosSectionProps) {
  const {
    userContexts,
    isLoadingUserContexts,
    isErrorUserContexts,
    refetchUserContexts,
  } = useContexts(userSlug)
  const { listContexts, isActive, setIsActive, setNameLanguage, nameLanguage } =
    useListContexts({
      contexts: userContexts,
    })
  const { selectedContextId, setSelectedContextId } = useModalContext()
  const [sortBy, setSortBy] = useState<ContextSort>('updated')

  const activeContexts = listContexts.filter((context) => context.isActive)
  const totalChunks = getUniqueLanguageChunks(listContexts)
  const linkedLanguageCount = new Set(
    listContexts.map((context) => context.language.id)
  ).size
  const [primaryContext] = listContexts

  const filteredContexts = useMemo(() => {
    const search = nameLanguage.trim().toLocaleLowerCase('pt-BR')
    const filtered = listContexts.filter((context) => {
      const searchableFields = [
        context.title,
        context.description,
        context.language.name,
        context.language.accent?.name,
        ...(context.interests ?? []),
      ]
      const matchesSearch =
        !search ||
        searchableFields.some((field) =>
          field?.toLocaleLowerCase('pt-BR').includes(search)
        )

      return (
        matchesSearch && (isActive === null || context.isActive === isActive)
      )
    })

    return filtered.sort((first, second) => {
      if (sortBy === 'name') {
        return first.title.localeCompare(second.title, 'pt-BR')
      }
      if (sortBy === 'chunks') {
        return second.language.totalChunks - first.language.totalChunks
      }
      return (
        new Date(second.updatedAt ?? second.createdAt).getTime() -
        new Date(first.updatedAt ?? first.createdAt).getTime()
      )
    })
  }, [isActive, listContexts, nameLanguage, sortBy])
  const effectiveSelectedContextId = filteredContexts.some(
    (context) => context.id === selectedContextId
  )
    ? selectedContextId
    : (filteredContexts[0]?.id ?? null)
  const hasNoContexts = listContexts.length === 0

  return {
    activeContexts,
    effectiveSelectedContextId,
    filteredContexts,
    hasNoContexts,
    isActive,
    isErrorUserContexts,
    isLoadingUserContexts,
    linkedLanguageCount,
    listContexts,
    nameLanguage,
    primaryContext,
    selectedContextId,
    setIsActive,
    setNameLanguage,
    setSelectedContextId,
    setSortBy,
    sortBy,
    totalChunks,
    userContexts,
    refetchUserContexts,
  }
}
