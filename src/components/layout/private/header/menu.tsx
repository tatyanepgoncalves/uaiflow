'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { menuLink } from '@/types/menu'

export default function Menu() {
  const pathaname = usePathname()

  return (
    <nav className="hidden flex-row items-center gap-1 min-[999px]:flex dark:border dark:border-white/6 dark:bg-white/3">
      {menuLink.map((link) => {
        const isActive = pathaname === link.href

        return (
          <Link
            className={cn(
              'w-fit truncate rounded-full px-2 py-1 text-center text-xs transition-all duration-300 hover:bg-muted hover:text-primary-hover md:text-sm',
              isActive
                ? 'bg-muted text-primary-hover dark:border dark:border-nav-link-active/40 dark:bg-nav-link-active/25 dark:text-white dark:shadow-md dark:shadow-nav-link-active/35'
                : 'text-description dark:text-text-tertiary'
            )}
            href={link.href}
            key={link.name}
          >
            {link.name}
          </Link>
        )
      })}
    </nav>
  )
}
