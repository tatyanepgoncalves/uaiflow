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
  const professionOrLevel = user.professionArea || 'Trilha personalizada'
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
    <section className="border-border/90 bg-card relative w-full overflow-hidden rounded-3xl border p-6 shadow-xs transition-colors sm:p-8 dark:border-zinc-800/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-purple-500/12 blur-3xl dark:bg-violet-500/15"
      />

      <div className="relative flex w-full flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
        <UserProfileAvatar
          avatarUrl={user.avatarUrl ?? ''}
          levelText={goalLevel ? `Meta ${goalLevel}` : 'Ativo'}
          name={displayName}
        />

        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <h2 className="font-heading text-card-foreground text-2xl font-extrabold tracking-tight wrap-break-word sm:text-3xl">
              {displayName}
            </h2>

            <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-xs font-semibold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
              @{displaySlug}
            </span>
          </div>

          <div className="flex flex-col gap-2 pt-0.5">
            <div className="text-muted-foreground flex items-center justify-center gap-2 text-xs sm:justify-start sm:text-sm">
              <GraduationCap
                aria-hidden="true"
                className="size-4 shrink-0 text-purple-600 dark:text-violet-400"
              />
              <p className="truncate font-medium">
                {professionOrLevel}
                {focusSummary ? ` • Foco: ${focusSummary}` : ''}
              </p>
            </div>

            {user.email ? (
              <div className="text-muted-foreground flex items-center justify-center gap-2 text-xs sm:justify-start sm:text-sm">
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-purple-600/80 dark:text-violet-400/80"
                />
                <p className="truncate">{user.email}</p>
              </div>
            ) : null}
          </div>

          <div className="pt-1">
            <span className="border-border/80 bg-muted/60 text-muted-foreground inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium">
              <Sparkles
                aria-hidden="true"
                className="size-3 shrink-0 text-purple-600 dark:text-violet-400"
              />
              <span className="truncate">
                Identidade e progresso sincronizados por contexto
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
