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
            className="size-10 rounded-full bg-transparent px-3 py-2"
            type="button"
          />
        }
      >
        <Avatar>
          <AvatarImage
            alt={`Imagem de ${user?.name}`}
            src={user?.avatarUrl ?? ''}
          />
          <AvatarFallback className="items-center justify-center bg-linear-to-tr from-[#433A91] to-[#3635AA] text-xs font-bold text-white uppercase">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="flex w-full flex-col justify-between gap-4 rounded-md border-[#A855F7]/20 p-5 sm:w-125"
        side="bottom"
      >
        <nav className="flex flex-col gap-2">
          {dropdownMenuLink.map((link) => {
            const Icon = link.icon

            return (
              <Link
                className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-200"
                href={link.href}
                key={link.href}
              >
                <Icon className="size-4 shrink-0" />
                <p>{link.name}</p>
              </Link>
            )
          })}
        </nav>

        <DropdownMenuSeparator />

        <ThemeToggle />

        <LogoutButton />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
