import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ThemeConfig from './theme-config'

interface HeaderChunkPracticeProps {
  slug: string
}

export default function HeaderChunkPractice({
  slug,
}: HeaderChunkPracticeProps) {
  return (
    <header className="flex w-full items-center justify-center p-6 md:px-8">
      <div className="flex w-full flex-col gap-2 max-2xl:max-w-7xl sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 text-sm font-semibold tracking-[0.24px]">
          <Link
            className="flex items-center gap-1 text-[#551ee7] dark:text-[#9D72FF]"
            href="/central-de-aprendizado"
          >
            <ArrowLeft className="size-3" />
            <p>Voltar à nuvem de chunks</p>
          </Link>

          <p className="hidden text-[#cac3d9] sm:block dark:text-[#443869]">
            /
          </p>
          <p className="hidden truncate text-[#1c192a] sm:block dark:text-zinc-400">
            {' '}
            {slug}
          </p>
        </div>

        <div className="w-fit max-w-50">
          <ThemeConfig button="rounded-full w-7 h-7" text="sr-only" />
        </div>
      </div>
    </header>
  )
}
