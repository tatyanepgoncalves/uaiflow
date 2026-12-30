import type { UserContext } from '@/types/user-context'
import ContextCard from './context-card'
import NewContextCard from './new-context-card'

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
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {filteredContexts.map((context) => (
        <li className="min-w-0" key={context.id}>
          <ContextCard
            context={context}
            isSelected={context.id === selectedContextId}
            setSelectedContextId={setSelectedContextId}
          />
        </li>
      ))}

      <li className="min-w-0">
        <NewContextCard />
      </li>
    </ul>
  )
}
