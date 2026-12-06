import { ChevronRight, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'
import ThemeConfig from '@/components/layout/private/header/theme-config'
import type { UserContext } from '@/types/user-context'
import { Pill } from '../primitives'

const separator = (
  <li aria-hidden="true" role="presentation">
    <ChevronRight className="size-3.5" />
  </li>
)

interface ContextBreadcrumbProps {
  context: UserContext
  isActive: boolean | null
  title: string
}

export function ContextBreadcrumb({
  context,
  title,
  isActive,
}: ContextBreadcrumbProps) {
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

      <div>
        <ul
          aria-label="Resumo do contexto"
          className="flex flex-wrap items-center gap-2"
        >
          <li>
            <Pill className="text-foreground">
              <span className="border-input rounded-sm border px-1 font-mono text-[10px]">
                {context.language.accent?.flag}
              </span>
              {context.language.name}
            </Pill>
          </li>
          <li>
            <Pill className="font-semibold" tone="primary">
              {context.currentLevel}
            </Pill>
          </li>

          {isActive ?? (
            <li>
              <Pill tone="success">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                Ativo
              </Pill>
            </li>
          )}
        </ul>
      </div>

      <div className="w-full max-w-30">
        <ThemeConfig className="w-full" compact />
      </div>
    </header>
  )
}
