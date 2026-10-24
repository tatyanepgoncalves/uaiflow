'use client'

import { Zap } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

interface UserProfileAvatarProps {
  avatarUrl?: string
  className?: string
  levelText?: string
  name?: string
}

export default function UserProfileAvatar({
  avatarUrl = '/avatar-placeholder.png',
  name = 'Usuário',
  levelText = 'Pro Level',
  className,
}: UserProfileAvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className={cn('relative inline-block w-fit', className)}>
      {/* ANEL EM GRADIENTE NEON */}
      <div className="rounded-full bg-linear-to-tr from-[#7042FF] via-[#A855F7] to-[#F472B6] p-0.75 shadow-lg shadow-purple-500/10">
        <Avatar className="h-28 w-28 rounded-full border-2 border-white bg-zinc-900 dark:border-[#0e091f]">
          <AvatarImage
            alt={`Imagem do usuário ${name}`}
            className="h-full w-full rounded-full object-cover"
            src={avatarUrl}
          />
          <AvatarFallback className="flex h-full w-full items-center justify-center rounded-full bg-linear-to-tr from-[#7042FF] via-[#A855F7] to-[#F472B6] font-bold text-lg text-white">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* BADGE (PRO LEVEL) */}
      <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-[#05b875] px-3 py-1 font-bold text-white text-xs shadow-emerald-500/20 shadow-md sm:right-0 sm:left-auto sm:translate-x-2">
        <Zap className="h-3.5 w-3.5 fill-white text-white" />
        <span>{levelText}</span>
      </div>
    </div>
  )
}
