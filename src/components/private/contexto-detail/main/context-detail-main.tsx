import type { UserContext } from '@/types/user-context'
import ContextInterest from './context-interest'

interface ContextDetailMainProps {
  contexto: UserContext
}

export default function ContextDetailMain({
  contexto,
}: ContextDetailMainProps) {
  return (
    <div>
      <ContextInterest interest={contexto.interests ?? []} />
    </div>
  )
}
