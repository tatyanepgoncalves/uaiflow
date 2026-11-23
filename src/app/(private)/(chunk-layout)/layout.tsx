'use client'

interface ChunkPracticeLayoutProps {
  children: React.ReactNode
}

export default function ChunkPracticeLayout({
  children,
}: ChunkPracticeLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">{children}</main>
    </div>
  )
}
