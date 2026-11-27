import { ChevronRight, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'
import ThemeConfig from '@/components/layout/private/header/theme-config'

const separator = (
  <li aria-hidden="true" role="presentation">
    <ChevronRight className="size-3.5" />
  </li>
)

export function ContextBreadcrumb({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between">
      <nav aria-label="Navegação estrutural">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm">
          <li>
            <Link
              className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
              href="/dashboard"
            >
              <LayoutDashboard aria-hidden="true" className="size-3.5" />
              Dashboard
            </Link>
          </li>
          {separator}
          <li>
            <Link
              className="hover:text-foreground transition-colors"
              href="/contextos"
            >
              Meus Contextos
            </Link>
          </li>
          {separator}
          <li aria-current="page" className="text-foreground font-medium">
            {title}
          </li>
        </ol>
      </nav>

      <div className="w-full max-w-30">
        <ThemeConfig className="w-full" text="sr-only" />
      </div>
    </header>
  )
}
