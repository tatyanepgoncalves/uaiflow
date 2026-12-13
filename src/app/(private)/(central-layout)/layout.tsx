import HeaderPrivate from '@/components/layout/private/header/header-private'

interface PrivateLayoutProps {
  children: React.ReactNode
}

export default function PrivateLayout({ children }: PrivateLayoutProps) {
  return (
    <div className="min-h-screen w-full">
      <HeaderPrivate />
      <main className="mx-auto w-full px-4 pt-3 pb-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
