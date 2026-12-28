'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { menuLink } from '@/types/menu'

export default function Menu() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Principal"
      className="hidden items-center gap-1 min-[999px]:flex"
    >
      {menuLink.map((link) => {
        const hrefPath = link.href.split('?')[0] ?? link.href
        const isActive =
          pathname === hrefPath || pathname.startsWith(`${hrefPath}/`)

        return (
          <Link
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'focus-visible:ring-ring shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 lg:px-5',
              isActive
                ? 'bg-purple-100 text-purple-800 dark:bg-violet-600/40 dark:text-violet-100'
                : 'hover:bg-muted text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
            )}
            href={link.href}
            key={link.href}
          >
            {link.name}
          </Link>
        )
      })}
    </nav>
  )
}
