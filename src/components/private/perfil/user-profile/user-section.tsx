'use client'

import { GraduationCap, Mail, Sparkles } from 'lucide-react'
import type { User } from '@/types/user'
import type { UserContext } from '@/types/user-context'
import UserProfileAvatar from './user-profile-avatar'

interface UserSectionProps {
  context: UserContext
  user: User
}

export default function UserSection({ user, context }: UserSectionProps) {
  const displayName = user.name || 'Aprendiz'
  const displaySlug = user.slug || 'aprendiz'
  const professionOrLevel = Array.isArray(user.professionArea)
    ? user.professionArea.join(', ')
    : user.professionArea || 'Trilha personalizada'
  const languageName = context.language.name || ''
  const accentGoal = context.language.accent.name || ''
  const goalLevel = context.goalLevel || ''

  const focusSummary = [
    languageName,
    accentGoal,
    goalLevel ? `Meta ${goalLevel}` : null,
  ]
    .filter(Boolean)
    .join(' • ')

  return (
    <section className="border-border/90 bg-card relative w-full min-w-0 overflow-hidden rounded-3xl border p-4 shadow-xs transition-colors sm:p-8 dark:border-zinc-800/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-purple-500/12 blur-3xl dark:bg-violet-500/15"
      />

      <div className="relative flex w-full min-w-0 flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
        <UserProfileAvatar
          avatarUrl={user.avatarUrl ?? ''}
          levelText={goalLevel ? `Meta ${goalLevel}` : 'Ativo'}
          name={displayName}
        />

        <div className="w-full min-w-0 flex-1 space-y-2.5">
          <div className="flex min-w-0 flex-wrap items-center justify-center gap-2 sm:justify-start">
            <h2 className="font-heading text-card-foreground min-w-0 text-xl font-extrabold tracking-tight break-words sm:text-3xl">
              {displayName}
            </h2>

            <span className="max-w-full truncate rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-xs font-semibold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
              @{displaySlug}
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-2 pt-0.5">
            <div className="text-muted-foreground flex min-w-0 items-start justify-center gap-2 text-xs sm:items-center sm:justify-start sm:text-sm">
              <GraduationCap
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-purple-600 sm:mt-0 dark:text-violet-400"
              />
              <p className="min-w-0 flex-1 font-medium break-words">
                {professionOrLevel}
                {focusSummary ? ` • Foco: ${focusSummary}` : ''}
              </p>
            </div>

            {user.email ? (
              <div className="text-muted-foreground flex min-w-0 items-center justify-center gap-2 text-xs sm:justify-start sm:text-sm">
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-purple-600/80 dark:text-violet-400/80"
                />
                <p className="min-w-0 truncate">{user.email}</p>
              </div>
            ) : null}
          </div>

          <div className="pt-1">
            <span className="border-border/80 bg-muted/60 text-muted-foreground inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium">
              <Sparkles
                aria-hidden="true"
                className="size-3 shrink-0 text-purple-600 dark:text-violet-400"
              />
              <span className="min-w-0 truncate">
                Identidade e progresso sincronizados por contexto
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
