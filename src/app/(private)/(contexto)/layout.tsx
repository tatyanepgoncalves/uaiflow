import HeaderPrivate from '@/components/layout/private/header/header-private'
import { UserContextFlowProvider } from '@/providers/user-context-flow-provider'

interface ContextLayoutProps {
  children: React.ReactNode
}

export default function ContextLayout({ children }: ContextLayoutProps) {
  return (
    <UserContextFlowProvider>
      <div className="bg-background text-foreground relative flex min-h-dvh flex-col overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-purple-500/12 via-violet-500/5 to-transparent dark:from-purple-950/45 dark:via-violet-950/20"
        />

        <HeaderPrivate />

        <main className="flex flex-1 flex-col">{children}</main>
      </div>
    </UserContextFlowProvider>
  )
}
