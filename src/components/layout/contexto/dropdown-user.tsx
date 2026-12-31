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
import { ThemeConfig } from '../theme/theme-config'

export default function DropdownUser() {
  const { user } = useAuth()

  const initials =
    user?.name
      ?.split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            className="border-border/80 bg-card/90 h-11 w-fit max-w-48 cursor-pointer gap-2.5 rounded-full border pr-3.5 pl-1.5 shadow-2xs transition-all hover:border-purple-500/35 hover:bg-purple-500/10 sm:max-w-60 dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/15"
            nativeButton={false}
            type="button"
            variant="outline"
          />
        }
      >
        <Avatar className="size-8 shrink-0">
          <AvatarImage
            alt={user?.name ? `Imagem de ${user.name}` : 'Avatar do usuário'}
            src={user?.avatarUrl ?? ''}
          />
          <AvatarFallback className="bg-linear-to-br from-purple-600 to-violet-600 text-xs font-bold text-white uppercase">
            {initials}
          </AvatarFallback>
        </Avatar>

        <span className="text-card-foreground truncate text-xs font-semibold capitalize sm:text-sm">
          {user?.name || 'Usuário'}
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="border-border/90 bg-card text-card-foreground w-72 space-y-2.5 rounded-3xl border p-4 shadow-xl dark:border-zinc-800/90"
      >
        <div className="flex items-center gap-3 px-1 py-0.5">
          <Avatar className="size-10 shrink-0">
            <AvatarImage
              alt={user?.name ? `Imagem de ${user.name}` : 'Avatar do usuário'}
              src={user?.avatarUrl ?? ''}
            />
            <AvatarFallback className="bg-linear-to-br from-purple-600 to-violet-600 text-xs font-bold text-white uppercase">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <p className="text-card-foreground truncate text-xs font-bold capitalize sm:text-sm">
              {user?.name}
            </p>
            <p className="text-muted-foreground truncate text-xs">
              {user?.email}
            </p>
          </div>
        </div>

        <Separator className="bg-border/70" />

        <nav aria-label="Menu do usuário" className="flex flex-col gap-1">
          {dropdownMenuLink.map((link) => {
            const Icon = link.icon

            return (
              <Link
                className="text-foreground/90 flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors hover:bg-purple-500/10 hover:text-purple-900 sm:text-sm dark:hover:bg-violet-500/15 dark:hover:text-violet-100"
                href={link.href}
                key={link.name}
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-purple-600 dark:text-violet-400"
                />
                <span className="truncate">{link.name}</span>
              </Link>
            )
          })}
        </nav>

        <Separator className="bg-border/70" />

        <div className="px-1">
          <ThemeConfig />
        </div>

        <Separator className="bg-border/70" />

        <div className="px-1">
          <LogoutButton />
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
