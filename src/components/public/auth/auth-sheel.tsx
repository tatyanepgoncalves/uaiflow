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
    // min-h-dvh 
    <section className="relative max-w-xl h-fit flex w-full items-center justify-center overflow-hidden p-8">
      {/* Luz ambiente */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-primary-500/25 dark:bg-primary-600/25 absolute -top-32 left-1/2 size-80 -translate-x-1/2 rounded-full blur-[120px] md:size-112" />
        <div className="bg-tertiary-500/10 dark:bg-tertiary-600/15 absolute -right-24 -bottom-24 size-64 rounded-full blur-[110px] md:size-96" />
      </div>

      <div className="relative z-10 flex w-full max-w-125 flex-col items-center gap-6">
        <div className="motion-safe:animate-fade-up relative">
          <div
            aria-hidden
            className="bg-secondary-600/40 absolute inset-2 rounded-2xl blur-2xl"
          />
          <Image alt="UAIFlow" className="relative" priority src={Logo} />
        </div>

        <div className="motion-safe:animate-fade-up text-center [--delay:80ms]">
          <h1 className="text-2xl font-bold tracking-[-0.24px] text-neutral-700 dark:text-neutral-100">
            {title}
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300">
            {description}
          </p>
        </div>

        <div 
        className='w-full'
          // className="shadow-primary-900/5 motion-safe:animate-fade-up relative w-full rounded-xl border border-black/5 bg-white/70 p-5 shadow-xl backdrop-blur-xl [--delay:160ms] sm:p-6 dark:border-white/10 dark:bg-white/4 dark:shadow-black/30"
        >
          <div
            aria-hidden
            className="via-primary-400/50 absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent to-transparent dark:via-white/30"
          />
          {children}
        </div>
      </div>
    </section>
  )
}
