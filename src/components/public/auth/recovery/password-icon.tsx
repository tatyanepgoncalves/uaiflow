import { Sparkles } from 'lucide-react'
import Image from 'next/image'
import ResetPassword from "@/assets/icons/reset.svg"

export default function PasswordIcon() {
  return (
    <div className="relative flex size-24 items-center justify-center rounded-full">
      <div className="flex size-20 items-center justify-center rounded-full border border-zinc-200/90 bg-white shadow-lg shadow-violet-950/15 dark:border-zinc-800 dark:bg-zinc-100">
        <Image alt="Icon" className="size-full shrink-0" src={ResetPassword} />
      </div>

      <span
        aria-hidden="true"
        className="absolute top-0.5 right-0.5 flex size-8 items-center justify-center rounded-full border border-violet-400/40 bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-violet-600/30 motion-safe:animate-bounce"
      >
        <Sparkles className="size-4 shrink-0" />
      </span>
    </div>
  )
}
