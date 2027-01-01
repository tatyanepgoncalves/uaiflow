import { getFormattedDate } from '@/lib/formatted-date'
import type { User } from '@/types/user'
import HeaderText from './header-text'

interface HeaderProfileProps {
  createdAt: string
  user: User
}

export default function HeaderProfile({ createdAt, user }: HeaderProfileProps) {
  const formattedDate = getFormattedDate(createdAt)

  const isAdmin = user.role === 'ADMIN'

  return (
    <header className="to-background relative max-w-full min-w-0 overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/12 via-violet-500/5 p-5 shadow-sm sm:p-7 dark:border-purple-400/20 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 size-52 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/15"
      />

      <div className="relative min-w-0 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-fuchsia-500/25 bg-fuchsia-500/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-fuchsia-800 dark:border-fuchsia-400/25 dark:bg-fuchsia-500/15 dark:text-fuchsia-300">
            <span className="wrap-break-word">
              {formattedDate
                ? `${isAdmin ? 'ADMIN' : 'MEMBRO'} • usuário desde ${formattedDate}`
                : `${isAdmin ? 'ADMIN' : 'MEMBRO'}`}
            </span>
          </span>
        </div>

        <HeaderText />
      </div>
    </header>
  )
}
