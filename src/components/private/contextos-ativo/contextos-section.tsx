'use client'

import useContexts from '@/hooks/contexts/use-contexts'
import useListContexts from '@/hooks/contexts/use-list-contexts'
import useModalContext from '@/hooks/contexts/use-modal-context'
import FiltersContexts from './filters-contexts'
import ListContexts from './list-contexts'

interface ContextosSectionProps {
  userId: string
}

export default function ContextosSection({ userId }: ContextosSectionProps) {
  const { userContexts } = useContexts(userId)
  const { listContexts, isActive, setIsActive, setNameLanguage, nameLanguage } =
    useListContexts({
      contexts: userContexts,
    })
  const { selectedContextId } = useModalContext()

  console.log('Contextos do usuário:', listContexts)
  // Contexto selecionado (ou o primeiro como padrão)
  const currentContext =
    listContexts.find((item) => item.id === selectedContextId) ||
    listContexts[0]

  // Filtro de idiomas dinâmico pelo termo de busca
  const filteredContexts = listContexts.filter(
    (item) =>
      item.language.name.toLowerCase().includes(nameLanguage.toLowerCase()) &&
      (isActive === null || item.isActive === isActive)
  )

  return (
    <div className="w-full space-y-4">
      <FiltersContexts
        isActive={isActive}
        searchTerm={nameLanguage}
        setIsActive={setIsActive}
        setSearchTerm={setNameLanguage}
      />

      <ListContexts
        currentCurrent={currentContext}
        filteredContexts={filteredContexts}
      />
    </div>
  )
}
