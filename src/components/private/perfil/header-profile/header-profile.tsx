import { getFormattedDate } from '@/lib/formatted-date'
import HeaderText from './header-text'

interface HeaderProfileProps {
  createdAt: string
}

export default function HeaderProfile({ createdAt }: HeaderProfileProps) {
  const formattedDate = getFormattedDate(createdAt)

  return (
    <section className="space-y-1">
      <div className="flex flex-col gap-1 md:flex-row">
        <div className="w-fit rounded-full border border-[#6E44FF] bg-[#F1EBFF] px-3 py-1 text-[11px] font-semibold tracking-[0.55px] text-[#4800D6] dark:border-[#ff90b3]/25 dark:bg-[#6e44ff]/12 dark:text-[#B892FF]">
          CONTA & IDENTIDADE SINÁPTICA • LGPD CONFORME
        </div>
        <div className="w-fit rounded-full border border-[#ff90b3]/40 bg-[#ffd9e2] px-3 py-1 text-[11px] font-semibold tracking-[0.55px] text-[#8c3354] dark:border-[#ff90b3]/25 dark:bg-[#ff90b3]/12 dark:text-[#ff90b3]">
          {formattedDate
            ? `Membro Fundador • desde ${formattedDate}`
            : 'Membro Fundador'}
        </div>
      </div>
      <HeaderText />
    </section>
  )
}
