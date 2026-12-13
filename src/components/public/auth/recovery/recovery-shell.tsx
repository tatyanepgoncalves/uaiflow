import { ArrowLeft, ChevronRight, CircleHelp, RotateCcwKey } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import AuthBackdrop from '../auth-backdrop'
import PasswordIcon from './password-icon'

const glassCard =
  'border border-zinc-200/90 bg-white/80 backdrop-blur-xl dark:border-zinc-800/90 dark:bg-zinc-950/80'

interface RecoveryShellProps {
  children: ReactNode
  description: string
  helpContent: ReactNode
  helpTitle: string
  title: string
}

export default function RecoveryShell({
  children,
  description,
  helpContent,
  helpTitle,
  title,
}: RecoveryShellProps) {
  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-zinc-50 px-4 py-8 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <AuthBackdrop />

      <div className="relative z-10 w-full max-w-md space-y-6">
        {/* Topo */}
        <header className="motion-safe:animate-fade-up grid grid-cols-[2.5rem_1fr_2.5rem] items-center">
          <Link
            aria-label="Voltar para o login"
            className="flex size-10 items-center justify-center rounded-full border border-zinc-200/80 bg-white/70 text-zinc-700 transition hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:text-violet-300"
            href="/"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>

          <span className="inline-flex items-center gap-1.5 justify-self-center rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:border-purple-400/25 dark:text-purple-300">
            <RotateCcwKey aria-hidden="true" className="size-3.5" />
            Acesso seguro
          </span>
        </header>

        {/* Ícone, título e descrição */}
        <div className="motion-safe:animate-fade-up flex flex-col items-center gap-4 text-center [--delay:60ms]">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-linear-to-tr from-purple-600/35 to-violet-500/35 blur-2xl"
            />
            <div className="relative">
              <PasswordIcon />
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {title}
            </h1>
            <p className="text-sm text-balance text-zinc-600 dark:text-zinc-400">
              {description}
            </p>
          </div>
        </div>

        {/* Card principal */}
        <div
          className={`${glassCard} motion-safe:animate-fade-up relative rounded-2xl p-5 shadow-xl shadow-violet-950/5 [--delay:140ms] sm:p-6 dark:shadow-black/40`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent dark:via-purple-400/40"
          />
          {children}
        </div>

        {/* Ajuda */}
        <aside className="motion-safe:animate-fade-up flex gap-3 rounded-2xl border border-zinc-200/70 bg-zinc-100/70 p-4 [--delay:220ms] dark:border-zinc-800/80 dark:bg-zinc-900/50">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-500/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
            <CircleHelp aria-hidden="true" className="size-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {helpTitle}
            </h2>
            <div className="text-xs leading-5 text-zinc-600 dark:text-zinc-400">
              {helpContent}
            </div>
          </div>
        </aside>

        {/* Rodapé */}
        <footer className="motion-safe:animate-fade-up text-center [--delay:340ms]">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Lembrou sua senha?
          </p>
          <Link
            className="group mt-1 inline-flex items-center gap-1 text-sm font-semibold text-violet-600 transition hover:text-purple-500 dark:text-violet-400 dark:hover:text-purple-300"
            href="/"
          >
            Voltar para o Login
            <ChevronRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </footer>
      </div>
    </main>
  )
}
