import FooterPrivate from '@/components/layout/private/footer-private'
import HeaderPrivate from '@/components/layout/private/header/header-private'

interface PrivateLayoutProps {
  children: React.ReactNode
}

export default function PrivateLayout({ children }: PrivateLayoutProps) {
  return (
    <section className="space-y-3">
      <HeaderPrivate />
      <section>{children}</section>
      <FooterPrivate />
    </section>
  )
}
