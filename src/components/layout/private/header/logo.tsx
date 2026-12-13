import { Brain } from 'lucide-react'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link
      aria-label="UAIFlow, ir para o início"
      className="focus-visible:ring-ring flex shrink-0 items-center gap-2 rounded-xl outline-none focus-visible:ring-2"
      href="/dashboard"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-linear-to-r from-purple-400 to-violet-500 text-white transition-[background-image] hover:from-purple-500 hover:to-violet-600 sm:size-10 dark:from-purple-600 dark:to-violet-700 dark:hover:from-purple-700 dark:hover:to-violet-800">
        <Brain aria-hidden="true" className="size-5 shrink-0 sm:size-6" />
      </span>
      <span className="font-heading text-heading-primary hidden text-lg font-bold tracking-tight sm:block md:text-xl">
        UAIFlow
      </span>
    </Link>
  )
}
