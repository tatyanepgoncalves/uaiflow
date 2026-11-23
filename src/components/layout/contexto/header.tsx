import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import DropdownUser from './dropdown-user'

export default function Header() {
  return (
    <header className="flex w-full items-center justify-center p-4 sm:px-6 lg:px-8">
      <div className="flex w-full items-center justify-between">
        <Link
          className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-[0,1px_2px_0px_0px_rgba(0,0,0,0.05)] dark:border dark:border-[#B892FF]/15 dark:bg-[#1F173D]/70"
          href="/contextos"
        >
          <ArrowLeft className="text-primary h-4 w-4 shrink-0 dark:text-[#8054FF]" />
          <p className="text-xs font-semibold tracking-[0.24px] text-[#1C192A] dark:text-[#E9E2FB]">
            contextos
          </p>
        </Link>

        <DropdownUser />
      </div>
    </header>
  )
}
