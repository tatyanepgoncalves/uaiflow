import { Brain } from 'lucide-react'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link
      aria-label="UAIFlow, ir para o início"
      className="focus-visible:ring-ring flex items-center gap-2 rounded-xl outline-none focus-visible:ring-2"
      href="/dashboard"
    >
      <span className="text-primary-foreground flex size-10 items-center justify-center rounded-xl bg-(image:--gradient-brand) transition-[background-image] hover:bg-(image:--gradient-brand-hover)">
        <Brain aria-hidden="true" className="size-6 shrink-0" />
      </span>
      <span className="font-heading text-heading-primary hidden text-xl font-bold tracking-tight md:block">
        UAIFlow
      </span>
    </Link>
  )
}
