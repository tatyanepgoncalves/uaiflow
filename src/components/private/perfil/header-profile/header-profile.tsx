import { ShieldCheck, Sparkles } from 'lucide-react'
import { getFormattedDate } from '@/lib/formatted-date'
import HeaderText from './header-text'

interface HeaderProfileProps {
  createdAt: string
}

export default function HeaderProfile({ createdAt }: HeaderProfileProps) {
  const formattedDate = getFormattedDate(createdAt)

  return (
    <header className="to-background relative overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/12 via-violet-500/5 p-6 shadow-sm sm:p-7 dark:border-purple-400/20 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 size-52 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/15"
      />

      <div className="relative space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-purple-800 uppercase shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-zinc-900/80 dark:text-violet-300">
            <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />
            <span>Conta & Identidade Sináptica • LGPD Conforme</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-500/25 bg-fuchsia-500/10 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-fuchsia-800 dark:border-fuchsia-400/25 dark:bg-fuchsia-500/15 dark:text-fuchsia-300">
            <Sparkles aria-hidden="true" className="size-3 shrink-0" />
            <span>
              {formattedDate
                ? `Membro Fundador • desde ${formattedDate}`
                : 'Membro Fundador'}
            </span>
          </span>
        </div>

        <HeaderText />
      </div>
    </header>
  )
}
