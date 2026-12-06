import PublicHeader from '@/components/layout/public/public-header'

interface PublicLayoutProps {
  children: React.ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <section className="space-y-2">
      <PublicHeader />
      <main className="flex w-full items-center justify-center">
        {children}
      </main>
    </section>
  )
}
