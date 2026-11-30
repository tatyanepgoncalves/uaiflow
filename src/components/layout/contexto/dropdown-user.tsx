'use client'

import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/context/auth-context'
import { dropdownMenuLink } from '@/types/menu'
import LogoutButton from '../buttons/logout-button'
import { ThemeToggle } from '../theme-toggle'

export default function DropdownUser() {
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
        render={<Button className="h-11 w-fit" type="button" variant="ghost" />}
      >
        <Avatar>
          <AvatarImage
            alt={`Imagem de ${user?.name}`}
            src={user?.avatarUrl ?? ''}
          />

          {/* <AvatarFallback className="flex items-center justify-center bg-[#551EE7] text-xs font-bold text-white uppercase dark:hidden">
            {initials}
          </AvatarFallback> */}

          <AvatarFallback className="bg-primary border-secondary-400 items-center justify-center border text-xs font-bold text-white uppercase">
            {initials}
          </AvatarFallback>
        </Avatar>

        <p className="truncate text-zinc-900 capitalize max-sm:w-20 dark:text-zinc-100">
          {user?.name}
        </p>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full space-y-2 rounded-md border-[#A855F7]/20 p-5 sm:w-[288px]">
        <div className="flex items-center gap-2">
          <Avatar>
            <AvatarImage
              alt={`Imagem de ${user?.name}`}
              src={user?.avatarUrl ?? ''}
            />

            <AvatarFallback className="flex items-center justify-center bg-[#551EE7] text-xs font-bold text-white uppercase dark:hidden">
              {initials}
            </AvatarFallback>

            <AvatarFallback className="hidden items-center justify-center bg-linear-to-tr from-[#6E44FF] to-[#8054FF] text-xs font-bold text-white uppercase dark:flex">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {user?.name}
            </p>
            <p className="text-xs text-zinc-500">{user?.email}</p>
          </div>
        </div>

        <Separator />

        {dropdownMenuLink.map((link) => {
          const Icon = link.icon

          return (
            <Link
              className="flex items-center gap-2"
              href={link.href}
              key={link.name}
            >
              <Icon className="text-primary dark:text-primary-500 size-4 shrink-0" />
              <p className="text-zinc-900 dark:text-zinc-300">{link.name}</p>
            </Link>
          )
        })}

        <Separator />

        <ThemeToggle />

        <Separator />

        <LogoutButton />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
