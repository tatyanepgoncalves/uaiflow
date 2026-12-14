'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useUserContextFlow } from '@/providers/user-context-flow-provider'
import { STEP_LINK, TABS } from '@/types/contexto'
import DropdownUser from './dropdown-user'

export default function Header() {
  const pathname = usePathname()
  const isContext = pathname === '/contexto'
  const flow = useUserContextFlow()
  const activeTabIndex = TABS.findIndex((tab) => tab.value === flow.activeTab)
  const linkIndex =
    activeTabIndex < 0 || activeTabIndex === TABS.length - 1
      ? 0
      : activeTabIndex + 1
  const currentLink = STEP_LINK[linkIndex]

  function advanceTab() {
    const currentIndex = TABS.findIndex((tab) => tab.value === flow.activeTab)
    const nextTab = TABS[currentIndex < 0 ? 0 : currentIndex + 1]

    if (nextTab) {
      flow.setActiveTab(nextTab.value)
    }
  }

  const actionPillClass =
    'inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 text-xs font-semibold text-purple-900 shadow-2xs transition-all hover:border-purple-600/45 hover:bg-purple-500/18 sm:text-sm dark:border-violet-400/25 dark:bg-violet-950/55 dark:text-violet-100 dark:hover:border-violet-400/45 dark:hover:bg-violet-900/65'

  return (
    <header className="border-border/70 bg-background/80 sticky top-0 z-20 flex w-full items-center justify-center border-b px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8 dark:border-zinc-800/80">
      <div
        className={cn(
          'flex w-full items-center gap-3',
          isContext ? 'justify-between' : 'justify-end'
        )}
      >
        {isContext ? (
          <div className="flex min-w-0 items-center gap-2">
            {currentLink.id === 1 ? (
              <Link className={actionPillClass} href="/contextos">
                <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
                <span className="truncate">{currentLink.label}</span>
              </Link>
            ) : (
              <button
                className={actionPillClass}
                onClick={advanceTab}
                type="button"
              >
                <span className="truncate">{currentLink.label}</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </button>
            )}
          </div>
        ) : null}

        <DropdownUser />
      </div>
    </header>
  )
}
