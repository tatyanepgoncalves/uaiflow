import Header from '@/components/layout/contexto/header'

interface ContextLayoutProps {
  children: React.ReactNode
}

export default function ContextLayout({ children }: ContextLayoutProps) {
  return (
    <section>
      <Header />
      <main>{children}</main>
    </section>
  )
}
