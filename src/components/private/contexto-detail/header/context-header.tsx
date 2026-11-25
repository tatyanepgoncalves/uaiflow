import type { UserContext } from '@/types/user-context'
import { ContextBreadcrumb } from './context-breadcrumb'
import { ContextHero } from './context-hero'

interface ContextoHeaderProps {
  contexto: UserContext
  isActive: boolean | null
}

export default function ContextHeader({
  contexto,
  isActive,
}: ContextoHeaderProps) {
  return (
    <div>
      <ContextBreadcrumb title={contexto.title} />

      <ContextHero context={contexto} isActive={isActive} />
    </div>
  )
}
