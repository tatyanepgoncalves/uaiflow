import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ThemeToggle } from '../../theme/theme-toggle'

interface HeaderChunkDetailProps {
  slug: string
}

export default function HeaderChunkDetail({ slug }: HeaderChunkDetailProps) {
  return (
    <header className="flex w-full items-center justify-center p-4 sm:px-6 md:px-8">
      <div className="flex w-full max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:max-w-full">
        <div className="flex items-center gap-1 text-sm font-semibold tracking-[0.24px]">
          <Link
            className="flex items-center gap-1 text-[#551ee7] dark:text-[#9D72FF]"
            href="/acervo"
          >
            <ArrowLeft className="size-3" />
            <p>Voltar ao Acervo</p>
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
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
