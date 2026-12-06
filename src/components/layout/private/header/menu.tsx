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
        const isActive =
          pathname === link.href || pathname.startsWith(`${link.href}/`)

        return (
          <Link
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'focus-visible:ring-ring rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2',
              isActive
                ? 'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100'
                : 'text-description-primary hover:bg-surface-container hover:text-heading-primary'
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
