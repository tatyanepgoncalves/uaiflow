'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/auth-context'
import { cn } from '@/lib/utils'
import { dropdownMenuLink, menuLink } from '@/types/menu'
import LogoutButton from '../../buttons/logout-button'
import { ThemeConfig } from '../../theme/theme-config'

function getInitials(name?: string) {
  const initials = (name ?? '')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return initials || 'U'
}

const itemClass =
  'text-description-primary hover:bg-surface-container hover:text-heading-primary flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm'

export default function UserMenu() {
  const pathname = usePathname()
  const { user } = useAuth()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Abrir menu do usuário"
            className="size-10 rounded-full p-0"
            type="button"
            variant="ghost"
          />
        }
      >
        <Avatar>
          <AvatarImage alt="" src={user?.avatarUrl ?? ''} />
          <AvatarFallback className="bg-(image:--gradient-brand) text-xs font-bold text-white uppercase">
            {getInitials(user?.name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-130 max-w-[calc(100vw-2rem)] space-y-4 rounded-md p-3 dark:border-zinc-800"
        side="bottom"
      >
        <div className="space-y-1 px-3 pt-1">
          <p className="text-heading-primary truncate text-sm font-semibold">
            {user?.name}
          </p>
          <p className="text-description-primary truncate text-xs">
            {user?.email}
          </p>
          <p className="text-success-foreground dark:text-success flex items-center gap-1.5 pt-1 text-[11px]">
            <span
              aria-hidden="true"
              className="bg-success size-1.5 rounded-full"
            />
            Banco de chunks individual
          </p>
        </div>

        {/* Navegação principal: só quando o Menu do header está oculto */}
        <nav aria-label="Principal" className="min-[999px]:hidden">
          <ul className="space-y-0.5">
            {menuLink.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`)

              return (
                <li key={link.href}>
                  <DropdownMenuItem
                    className={cn(
                      itemClass,
                      isActive &&
                        'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100'
                    )}
                    render={
                      <Link
                        aria-current={isActive ? 'page' : undefined}
                        href={link.href}
                      />
                    }
                  >
                    {link.name}
                  </DropdownMenuItem>
                </li>
              )
            })}
          </ul>
        </nav>

        <nav aria-label="Conta">
          <ul className="space-y-0.5">
            {dropdownMenuLink.map((link) => {
              const Icon = link.icon

              return (
                <li key={link.href}>
                  <DropdownMenuItem
                    className={itemClass}
                    render={<Link href={link.href} />}
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    {link.name}
                  </DropdownMenuItem>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="p-3">
          <ThemeConfig />
        </div>

        <LogoutButton />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
