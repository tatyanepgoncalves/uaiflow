import Image from 'next/image'
import type { ReactNode } from 'react'
import Logo from '@/assets/logo.png'

interface AuthShellProps {
  children: ReactNode
  description: string
  title: string
}

export default function AuthShell({
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <div className="relative z-10 flex w-full max-w-120 flex-col items-center gap-6">
      <div className="motion-safe:animate-fade-up relative flex flex-col items-center">
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-2xl bg-linear-to-tr from-purple-600/35 to-violet-500/35 blur-2xl"
        />
        <Image
          alt="UAIFlow"
          className="relative h-auto w-auto object-contain"
          priority
          src={Logo}
        />
      </div>

      <div className="motion-safe:animate-fade-up space-y-1.5 text-center [--delay:80ms]">
        <span className="inline-flex items-center rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:text-purple-300">
          UAIFlow
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {title}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>

      <div className="motion-safe:animate-fade-up relative w-full rounded-2xl border border-zinc-200/90 bg-white/80 p-5 shadow-xl shadow-violet-950/5 backdrop-blur-xl [--delay:160ms] sm:p-6 dark:border-zinc-800/90 dark:bg-zinc-950/80 dark:shadow-black/40">
        <div
          aria-hidden="true"
          className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent dark:via-purple-400/40"
        />
        {children}
      </div>
    </div>
  )
}
