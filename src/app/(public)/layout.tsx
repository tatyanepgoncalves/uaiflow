interface PublicLayoutProps {
  children: React.ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <section >
      <main className="min-h-screen w-full flex items-center justify-center">{children}</main>
    </section>
  )
}
