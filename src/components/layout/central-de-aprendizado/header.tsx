'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ThemeToggle } from '@/components/layout/theme/theme-toggle'
import useCentralAprendizagem from '@/hooks/central-aprendizagem/use-central-aprendizagem'
import { CLOUD_PATH } from '@/utils/central-de-aprendizagem'

interface HeaderProps {
  path: string
  pathText: string
}

export default function Header({ path, pathText }: HeaderProps) {
  const { hasQueue, currentIndex, slugsQueue } = useCentralAprendizagem()

  return (
    <header className="border-border/70 bg-background/80 sticky top-0 z-20 flex w-full items-center justify-between gap-3 border-b px-4 py-3.5 backdrop-blur-md sm:px-6 md:px-8 dark:border-zinc-800/80">
      <Link
        className="text-muted-foreground focus-visible:ring-ring inline-flex shrink-0 items-center gap-2 rounded-full border border-transparent px-3 py-1.5 text-xs font-semibold transition-all hover:border-purple-500/35 hover:bg-purple-500/10 hover:text-purple-900 focus-visible:ring-2 focus-visible:outline-none sm:text-sm dark:hover:border-violet-400/30 dark:hover:bg-violet-500/15 dark:hover:text-violet-200"
        href={path || CLOUD_PATH}
      >
        <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
        <span>{pathText ? pathText : 'Voltar à nuvem'}</span>
      </Link>

      {hasQueue ? (
        <span
          aria-live="polite"
          className="rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 font-mono text-xs font-semibold text-purple-800 tabular-nums dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200"
        >
          {currentIndex + 1} / {slugsQueue.length}
        </span>
      ) : null}

      <div className="flex shrink-0 items-center">
        <ThemeToggle />
      </div>
    </header>
  )
}
