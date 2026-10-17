'use client'

import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/auth-context'
import { dropdownMenuLink } from '@/types/menu'
import LogoutButton from '../../buttons/logout-button'
import { ThemeToggle } from '../../theme-toggle'

export default function UserAvatar() {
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
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            className="h-10 px-3 py-2"
            type="button"
            variant="dropdownAvatar"
          />
        }
      >
        <span className="hidden max-w-25 truncate font-semibold text-xs text-zinc-800 sm:inline dark:text-zinc-200">
          {user?.name}
        </span>
        <Avatar>
          <AvatarImage
            alt={`Imagem de ${user?.name}`}
            src={user?.avatarUrl ?? ''}
          />
          <AvatarFallback className="items-center justify-center bg-linear-to-tr from-[#6E44FF] to-[#8054FF] font-bold text-white text-xs uppercase dark:flex">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="flex w-full flex-col justify-between gap-4 rounded-md border-[#A855F7]/20 p-5 sm:w-125"
        side="bottom"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-black text-sm dark:text-white">
              {user?.name}
            </p>
            <p className="text-[11px] text-zinc-800 dark:text-zinc-400">
              {user?.email}
            </p>
          </div>

          <div className="mt-1 flex items-center gap-1.5 text-[10px] text-emerald-800 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 dark:bg-emerald-400" />
            <span>Banco de chunks individual</span>
          </div>
        </div>

        <DropdownMenuSeparator />

        <nav className="flex flex-col gap-2">
          {dropdownMenuLink.map((link) => {
            const Icon = link.icon

            return (
              <Link
                className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                href={link.href}
                key={link.href}
              >
                <Icon className="h-4 w-4" />
                <p>{link.name}</p>
              </Link>
            )
          })}
        </nav>

        <DropdownMenuSeparator />

        <ThemeToggle />

        <DropdownMenuSeparator />

        <LogoutButton />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
