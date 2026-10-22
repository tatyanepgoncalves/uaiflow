'use client'

import { Menu } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { menuLink } from '@/types/menu'
import LogoutButton from '../../buttons/logout-button'
import ThemeConfig from './theme-config'

export default function MenuMobile() {
  const pathname = usePathname()

  return (
    <div className="block min-[999px]:hidden">
      <Sheet>
        <SheetTrigger
          render={<Button size="icon-sm" type="button" variant="outline" />}
        >
          <Menu />
        </SheetTrigger>
        <SheetContent className="px-3">
          <div className="mt-auto flex flex-col gap-3">
            {menuLink.map((link) => {
              const isActive = pathname === link.href
              return (
                <SheetClose
                  key={link.name}
                  render={
                    <Link
                      className={cn(
                        'rounded-md px-4 py-2 text-sm text-zinc-500 tracking-[0.44px] transition-all duration-300 hover:bg-muted dark:hover:border dark:hover:border-nav-link-active/40 dark:hover:bg-nav-link-active/25 dark:hover:text-white',
                        isActive
                          ? 'bg-muted text-primary-hover dark:border dark:border-nav-link-active/40 dark:bg-nav-link-active/25 dark:text-white dark:shadow-md dark:shadow-nav-link-active/35'
                          : 'hover:bg-muted hover:text-primary-hover dark:hover:border dark:hover:border-nav-link-active/40 dark:hover:bg-nav-link-active/25 dark:hover:text-white dark:hover:shadow-md dark:hover:shadow-nav-link-active/35'
                      )}
                      href={link.href}
                    />
                  }
                >
                  {link.name}
                </SheetClose>
              )
            })}
          </div>

          <SheetFooter>
            <ThemeConfig />
            <LogoutButton />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
