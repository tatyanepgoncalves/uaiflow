import { useEffect } from 'react'
import useContexts from './contexts/use-contexts'
import useListContexts from './contexts/use-list-contexts'
import useModalContext from './contexts/use-modal-context'

interface UseSelectLanguageProps {
  userSlug: string
}

export default function useSelectLanguage({
  userSlug,
}: UseSelectLanguageProps) {
  const { userContexts, isErrorUserContexts, isLoadingUserContexts } =
    useContexts(userSlug)
  const { listContexts } = useListContexts({ contexts: userContexts })

  const {
    open,
    setOpen,
    selectedContextId,
    setSelectedContextId,
    searchTerm,
    setSearchTerm,
  } = useModalContext()

  // Contexto selecionado (ou o primeiro como padrão)
  const currentContext =
    listContexts.find((item) => item.id === selectedContextId) ||
    listContexts.find((item) => item.isActive) ||
    listContexts[0]
  const activeContextsCount = listContexts.filter(
    (context) => context.isActive
  ).length

  useEffect(() => {
    if (isLoadingUserContexts || isErrorUserContexts) {
      return
    }

    const selectedContextExists = listContexts.some(
      (context) => context.id === selectedContextId
    )
    if (selectedContextExists) {
      return
    }

    const defaultContext =
      listContexts.find((context) => context.isActive) || listContexts[0]
    setSelectedContextId(defaultContext?.id ?? null)
  }, [
    isLoadingUserContexts,
    isErrorUserContexts,
    listContexts,
    selectedContextId,
    setSelectedContextId,
  ])

  // Filtro de idiomas dinâmico pelo termo de busca
  const filteredContexts = listContexts.filter((item) =>
    item.language.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return {
    userContexts,
    isErrorUserContexts,
    isLoadingUserContexts,
    listContexts,
    open,
    setOpen,
    selectedContextId,
    setSelectedContextId,
    searchTerm,
    setSearchTerm,
    currentContext,
    activeContextsCount,
    filteredContexts,
  }
}
