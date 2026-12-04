import Header from '@/components/layout/contexto/header'
import { UserContextFlowProvider } from '@/components/private/contextos/user-context-flow-provider'

interface ContextLayoutProps {
  children: React.ReactNode
}

export default function ContextLayout({ children }: ContextLayoutProps) {
  return (
    <UserContextFlowProvider>
      <section>
        <Header />
        <main>{children}</main>
      </section>
    </UserContextFlowProvider>
  )
}
