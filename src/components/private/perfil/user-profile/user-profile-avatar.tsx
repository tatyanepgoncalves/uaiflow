'use client'

import { Zap } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { getInitials } from '@/utils/get-initials'

interface UserProfileAvatarProps {
  avatarUrl?: string
  className?: string
  levelText?: string
  name?: string
}

export default function UserProfileAvatar({
  avatarUrl = '',
  name = 'Usuário',
  levelText = 'Pro Level',
  className,
}: UserProfileAvatarProps) {
  const initials = getInitials(name)

  return (
    <div className={cn('relative inline-block w-fit shrink-0', className)}>
      {/* Anel em gradiente roxo/violeta */}
      <div className="rounded-full bg-linear-to-tr from-purple-600 via-violet-500 to-fuchsia-500 p-0.75 shadow-lg shadow-purple-950/15 dark:shadow-purple-950/40">
        <Avatar className="border-card bg-muted size-24 rounded-full border-2 sm:size-28">
          <AvatarImage
            alt={`Imagem do usuário ${name}`}
            className="size-full rounded-full object-cover"
            src={avatarUrl}
          />
          <AvatarFallback className="flex size-full items-center justify-center rounded-full bg-linear-to-tr from-purple-600 via-violet-600 to-indigo-600 text-lg font-extrabold text-white sm:text-xl">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Crachá de nível */}
      <span className="border-card bg-primary text-primary-foreground absolute -bottom-1.5 left-1/2 inline-flex max-w-[calc(100%+1rem)] -translate-x-1/2 items-center gap-1 truncate rounded-full border-2 px-3 py-0.5 text-[11px] font-bold whitespace-nowrap shadow-md shadow-purple-950/20 sm:right-0 sm:left-auto sm:translate-x-1.5 dark:bg-violet-600 dark:text-white">
        <Zap aria-hidden="true" className="size-3 fill-current" />
        <span>{levelText}</span>
      </span>
    </div>
  )
}
