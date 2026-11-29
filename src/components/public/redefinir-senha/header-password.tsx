import { ChevronLeft, RotateCcwKey } from 'lucide-react'
import Link from 'next/link'

export default function HeaderPassword() {
  return (
    <header className="flex w-full items-center gap-15">
      <Link
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-200 p-3"
        href="/"
      >
        <ChevronLeft className="text-primary-600 size-4 shrink-0" />
      </Link>

      <div className="flex items-center gap-3 rounded-full bg-neutral-200 px-3 py-1">
        <RotateCcwKey className="text-primary-600 size-5 shrink-0" />
        <p className="text-sm tracking-[0.55px] text-neutral-500">
          Acesso Seguro
        </p>
      </div>
    </header>
  )
}
