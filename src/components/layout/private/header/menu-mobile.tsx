'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/auth-context'
import { cn } from '@/lib/utils'
import { dropdownMenuLink, menuLink } from '@/types/menu'
import LogoutButton from '../../buttons/logout-button'
import ThemeConfig from './theme-config'

export default function MenuMobile() {
  const pathname = usePathname()
  const { user } = useAuth()

  // Correção segura para pegar a primeira letra do Nome e do Sobrenome
  const initials =
    user?.name
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U'

  return (
    <div className="block md:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              className="h-10 w-10 border-0"
              //  variant="dropdownAvatar"
            />
          }
        >
          <Avatar>
            <AvatarImage
              alt={`Imagem de ${user?.name}`}
              src={user?.avatarUrl ?? ''}
            />
            <AvatarFallback className="items-center justify-center bg-linear-to-tr from-[#6E44FF] to-[#8054FF] text-xs font-bold text-white uppercase dark:flex">
              {initials}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="flex w-70 max-w-full flex-col justify-between gap-4 rounded-md border-[#A855F7]/20 p-5 sm:w-150"
          side="bottom"
        >
          <div className="flex flex-col gap-0.5">
            <div>
              <p className="text-sm font-bold text-black dark:text-white">
                {user?.name}
              </p>
              <p className="text-[11px] text-zinc-800 dark:text-zinc-400">
                {user?.email}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-emerald-800 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 dark:bg-emerald-400" />
              <span>Banco de chunks individual</span>
            </div>
          </div>

          <DropdownMenuSeparator />

          <nav className="flex flex-col gap-2">
            {menuLink.map((link) => {
              const isActive = pathname === link.href

              return (
                <Link
                  className={cn(
                    'hover:border-primary flex items-center gap-2 px-1 py-2 text-sm duration-300 hover:border-b hover:text-zinc-800 dark:hover:text-zinc-300',
                    isActive
                      ? 'border-primary border-b font-medium text-zinc-950 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400'
                  )}
                  href={link.href}
                  key={link.href}
                >
                  <p>{link.name}</p>
                </Link>
              )
            })}

            <DropdownMenuSeparator />
            {dropdownMenuLink.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  className={cn(
                    'hover:border-primary flex items-center gap-2 px-1 py-2 text-sm duration-300 hover:border-b hover:text-zinc-800 dark:hover:text-zinc-300',
                    isActive
                      ? 'border-primary border-b font-medium text-zinc-950 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400'
                  )}
                  href={link.href}
                  key={link.href}
                >
                  <p>{link.name}</p>
                </Link>
              )
            })}
          </nav>

          <DropdownMenuSeparator />

          <ThemeConfig button="w-10 rounded-full" text="hidden" />

          <DropdownMenuSeparator />

          <LogoutButton />
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
