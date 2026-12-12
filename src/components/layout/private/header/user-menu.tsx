'use client'

import { Sparkles } from 'lucide-react'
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
    .trim()
    // biome-ignore lint/style/useUnicodeRegex: it's necessary
    // biome-ignore lint/performance/useTopLevelRegex: it's necessary
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return initials || 'U'
}

const itemClass =
  'group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-700 transition-all duration-150 hover:translate-x-0.5 hover:bg-violet-500/10 hover:text-zinc-950 focus:bg-violet-500/10 focus:text-zinc-950 dark:text-zinc-300 dark:hover:bg-violet-500/15 dark:hover:text-white dark:focus:bg-violet-500/15 dark:focus:text-white'

export default function UserMenu() {
  const pathname = usePathname()
  const { user } = useAuth()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Abrir menu do usuário"
            className="relative size-10 rounded-full p-0 ring-2 ring-violet-500/35 ring-offset-2 ring-offset-white transition hover:ring-violet-500/75 dark:ring-offset-zinc-950"
            type="button"
            variant="ghost"
          />
        }
      >
        <Avatar className="size-9">
          <AvatarImage
            alt={user?.name ?? 'Avatar do usuário'}
            src={user?.avatarUrl ?? ''}
          />
          <AvatarFallback className="uppercase">
            {getInitials(user?.name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-88 max-w-[calc(100vw-2rem)] space-y-3 rounded-2xl border border-zinc-200/90 bg-white/95 p-3 shadow-xl shadow-violet-950/10 backdrop-blur-md sm:w-96 dark:border-zinc-800/90 dark:bg-zinc-950/95 dark:shadow-black/40"
        side="bottom"
      >
        {/* Cabeçalho do perfil com destaque criativo na medida */}
        <div className="relative overflow-hidden rounded-xl border border-purple-500/20 bg-linear-to-br from-purple-500/10 via-violet-500/5 to-zinc-100/60 p-3 dark:border-purple-400/20 dark:from-purple-500/15 dark:via-violet-500/10 dark:to-zinc-900/60">
          <div className="flex items-center gap-3">
            <Avatar className="size-10 shrink-0 ring-1 ring-purple-500/30">
              <AvatarImage
                alt={`Imagem de ${user?.name}`}
                src={user?.avatarUrl ?? ''}
              />
              <AvatarFallback className="uppercase">
                {getInitials(user?.name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {user?.name || 'Usuário'}
              </p>
              {user?.email ? (
                <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {user.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-700 dark:text-violet-300">
            <Sparkles aria-hidden="true" className="size-3 shrink-0" />
            <span>Banco de chunks individual</span>
          </div>
        </div>

        {/* Navegação principal: só quando o Menu do header está oculto */}
        <nav
          aria-label="Principal"
          className="border-t border-zinc-200/80 pt-2 min-[999px]:hidden dark:border-zinc-800/80"
        >
          <p className="mb-1 px-3 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
            Navegação
          </p>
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
                        'bg-linear-to-r from-purple-600/15 to-violet-500/10 font-medium text-violet-700 dark:from-purple-500/20 dark:to-violet-500/10 dark:text-violet-200'
                    )}
                    render={
                      <Link
                        aria-current={isActive ? 'page' : undefined}
                        href={link.href}
                      />
                    }
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1.5 rounded-full transition',
                        isActive
                          ? 'bg-violet-600 dark:bg-violet-400'
                          : 'bg-zinc-300 group-hover:bg-violet-500 dark:bg-zinc-700'
                      )}
                    />
                    <span>{link.name}</span>
                  </DropdownMenuItem>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Links de conta */}
        <nav
          aria-label="Conta"
          className="border-t border-zinc-200/80 pt-2 dark:border-zinc-800/80"
        >
          <p className="mb-1 px-3 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
            Conta
          </p>
          <ul className="space-y-0.5">
            {dropdownMenuLink.map((link) => {
              const Icon = link.icon
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`)

              return (
                <li key={link.href}>
                  <DropdownMenuItem
                    className={cn(
                      itemClass,
                      isActive &&
                        'bg-violet-500/12 font-medium text-violet-700 dark:text-violet-200'
                    )}
                    render={
                      <Link
                        aria-current={isActive ? 'page' : undefined}
                        href={link.href}
                      />
                    }
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-purple-600/80 transition group-hover:text-violet-600 dark:text-purple-400/80 dark:group-hover:text-violet-300"
                    />
                    <span>{link.name}</span>
                  </DropdownMenuItem>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Tema e saída */}
        <div className="space-y-1.5 border-t border-zinc-200/80 pt-2 dark:border-zinc-800/80">
          <div className="rounded-xl bg-zinc-100/70 px-2 py-1.5 dark:bg-zinc-900/60">
            <ThemeConfig />
          </div>

          <LogoutButton />
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
