'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ThemeConfig } from '@/components/layout/theme/theme-config'
import useCentralAprendizagem from '@/hooks/central-aprendizagem/use-central-aprendizagem'
import { CLOUD_PATH } from '@/utils/central-de-aprendizagem'

interface HeaderProps {
  path: string
  pathText: string
}

export default function Header({ path, pathText }: HeaderProps) {
  const { hasQueue, currentIndex, slugsQueue } = useCentralAprendizagem()

  return (
    <header className="flex w-full items-center justify-between p-4 sm:px-6 md:px-8">
      <Link
        className="text-muted-foreground hover:text-heading-primary focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-full py-1 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
        href={path || CLOUD_PATH}
      >
        <ArrowLeft className="size-4 shrink-0" />
        {pathText ? pathText : 'Voltar à nuvem'}
      </Link>
      {hasQueue ? (
        <span className="text-muted-foreground font-mono text-xs">
          {currentIndex + 1} / {slugsQueue.length}
        </span>
      ) : null}
      <div className="w-fit max-w-50">
        <ThemeConfig />
      </div>
    </header>
  )
}
