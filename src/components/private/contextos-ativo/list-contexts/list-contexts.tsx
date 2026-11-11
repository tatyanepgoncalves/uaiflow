import type { UserContext } from '@/types/user-context'
import ContextCard from './context-card'

interface ListContextsProps {
  filteredContexts: UserContext[]
  selectedContextId: string | null
  setSelectedContextId: (contextId: string) => void
}

export default function ListContexts({
  filteredContexts,
  selectedContextId,
  setSelectedContextId,
}: ListContextsProps) {
  return (
    <div className="grid w-full grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
      {filteredContexts.map((context) => (
        <ContextCard
          context={context}
          isSelected={context.id === selectedContextId}
          key={context.id}
          setSelectedContextId={setSelectedContextId}
        />
      ))}
    </div>
  )
}
