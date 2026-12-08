'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUserContextFlow } from '@/components/private/contextos/user-context-flow-provider'
import { cn } from '@/lib/utils'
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

  return (
    <header className="flex w-full items-center justify-center p-4 sm:p-6 lg:p-8">
      <div
        className={cn(
          'flex w-full items-center',
          isContext ? 'justify-between' : 'justify-end'
        )}
      >
        {isContext ? (
          <div className="flex items-center gap-2">
            {currentLink.id === 1 ? (
              <Link
                className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-[0,1px_2px_0px_0px_rgba(0,0,0,0.05)] dark:border dark:border-[#B892FF]/15 dark:bg-[#1F173D]/70"
                href="/contextos"
              >
                <p className="text-xs font-semibold tracking-[0.24px] text-[#1C192A] dark:text-[#E9E2FB]">
                  {currentLink.label}
                </p>
              </Link>
            ) : (
              <button
                className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-[0,1px_2px_0px_0px_rgba(0,0,0,0.05)] dark:border dark:border-[#B892FF]/15 dark:bg-[#1F173D]/70"
                onClick={advanceTab}
                type="button"
              >
                <p className="text-xs font-semibold tracking-[0.24px] text-[#1C192A] dark:text-[#E9E2FB]">
                  {currentLink.label}
                </p>
              </button>
            )}
          </div>
        ) : null}

        <DropdownUser />
      </div>
    </header>
  )
}
