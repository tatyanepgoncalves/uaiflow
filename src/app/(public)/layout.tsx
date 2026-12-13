import PublicHeader from '@/components/layout/public/public-header'

interface PublicLayoutProps {
  children: React.ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Luz ambiente em purple e violet */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px] md:h-112 md:w-md dark:bg-violet-600/25" />
        <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-purple-500/15 blur-[110px] md:h-96 md:w-96 dark:bg-purple-500/20" />
      </div>

      <PublicHeader />

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  )
}
