import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ThemeConfig from './theme-config'

interface HeaderChunkDetailProps {
  slug: string
}

export default function HeaderChunkDetail({ slug }: HeaderChunkDetailProps) {
  return (
    <header className="flex w-full items-center justify-center p-6 md:px-8">
      <div className="flex w-full items-center justify-between max-2xl:max-w-7xl">
        <div className="flex items-center gap-2 font-semibold text-sm tracking-[0.24px]">
          <Link
            className="flex items-center gap-1 text-[#551ee7] dark:text-[#9D72FF]"
            href="/acervo"
          >
            <ArrowLeft className="size-3" />
            <p>Voltar ao Acervo</p>
          </Link>
          <p className="text-[#cac3d9] dark:text-[#443869]">/</p>
          <p className="text-[#6b6684] dark:text-[#8e82b3]">Acervo</p>
          <p className="text-[#cac3d9] dark:text-[#443869]">/</p>
          <p className="text-[#1c192a] dark:text-[#f5f0ff]"> {slug}</p>
        </div>

        <div className="w-fit max-w-50">
          <ThemeConfig button="rounded-full w-7 h-7" text="sr-only" />
        </div>
      </div>
    </header>
  )
}
