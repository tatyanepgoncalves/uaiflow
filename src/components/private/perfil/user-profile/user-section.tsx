'use client'

import { GraduationCap, Mail } from 'lucide-react'
import type { User } from '@/types/user'
import useDashboard from '../../dashboard/hooks/use-dashboard'
import UserProfileAvatar from './user-profile-avatar'

interface UserSectionProps {
  user: User | null
}

export default function UserSection({ user }: UserSectionProps) {
  const { selectedContext } = useDashboard(user?.id ?? '')

  // Constrói a descrição do foco/nível dinamicamente a partir do contexto do usuário
  const professionOrLevel = user?.professionArea || 'Estudante Avançada'
  const languageName = selectedContext?.language.name || 'Inglês'
  const accentGoal =
    selectedContext?.language?.accent?.name || 'General American'
  const goalLevel = selectedContext?.goalLevel || 'B2'

  return (
    <section className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]">
      <div className="flex w-full flex-col gap-6 md:flex-row md:items-center">
        {/* AVATAR DO USUÁRIO */}
        <UserProfileAvatar
          avatarUrl={user?.avatarUrl ?? ''}
          levelText="Pro Level"
          name={user?.name ?? 'Sofia Alencar'}
        />

        {/* INFORMAÇÕES DO USUÁRIO */}
        <div className="flex flex-col gap-[5.5px]">
          {/* Nome e Handle (@slug) lado a lado */}
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
              {user?.name ?? 'Sofia Alencar'}
            </h2>

            <div className="rounded-full bg-[#EAE3FF] px-2.5 py-0.5 dark:bg-[#7A52FF]/25">
              <span className="text-[11px] font-semibold tracking-wide text-[#551EE7] dark:text-[#B892FF]">
                @{user?.slug ?? 'sofia.alencar'}
              </span>
            </div>
          </div>

          {/* Nível / Profissão & Foco do Contexto */}
          <div className="flex items-start gap-2.5 text-[#484456] dark:text-[#B3ABD2]">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#7A52FF] dark:text-[#B892FF]" />
            <p className="truncate text-xs leading-relaxed sm:text-sm">
              {professionOrLevel} • Foco: {languageName} - {accentGoal} &{' '}
              {goalLevel}
            </p>
          </div>

          {/* Email do Usuário */}
          <div className="flex items-center gap-2.5 text-[#797488]">
            <Mail className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" />
            <p className="truncate text-xs font-normal sm:text-sm">
              {user?.email ?? 'sofia.alencar@neuroflow.io'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
