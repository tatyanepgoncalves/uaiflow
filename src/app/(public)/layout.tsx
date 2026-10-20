interface PublicLayoutProps {
  children: React.ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <section>
      <main className="flex min-h-screen w-full items-center justify-center">
        {children}
      </main>
    </section>
  )
}
