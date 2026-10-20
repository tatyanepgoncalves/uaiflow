import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import DropdownUser from './dropdown-user'

export default function Header() {
  return (
    <header className="flex w-full items-center justify-center p-4 sm:px-6 lg:px-8">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-[0,1px_2px_0px_0px_rgba(0,0,0,0.05)] dark:border dark:border-[#B892FF]/15 dark:bg-[#1F173D]/70"
            href="/contextos"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-primary dark:text-[#8054FF]" />
            <p className="font-semibold text-[#1C192A] text-xs tracking-[0.24px] dark:text-[#E9E2FB]">
              Voltar para contextos
            </p>
          </Link>

          <div className="flex items-center gap-1.5 rounded-full border border-[#B892FF]/15 bg-[#EBDCFF]/50 px-3 py-1 dark:bg-[#1F173D]/70">
            <div className="h-1.5 w-1.5 rounded-full bg-[#551EE7] dark:bg-[#8054FF]" />
            <span className="text-[#552F97] text-xs tracking-[0.44px] dark:text-[#B8AECD]">
              Contextos de Estudo & Isolamento Sináptico
            </span>
          </div>
        </div>

        <DropdownUser />
      </div>
    </header>
  )
}
