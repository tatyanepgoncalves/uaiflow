'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ContextDetailDropdown from '@/components/dropdown/context-detail-dropdown'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import type { UserContext } from '@/types/user-context'

interface ContextoDetailHeaderProps {
  contexto: UserContext
  isActive: boolean | null
}

export default function ContextoDetailHeader({
  contexto,
  isActive,
}: ContextoDetailHeaderProps) {
  const { handleDelete, isDeleting } = useUserContextDetails(contexto.slug)

  return (
    <header>
      <Link
        className="text-muted-foreground flex items-center text-sm tracking-wide"
        href="/contextos"
      >
        <ArrowLeft className="size-5 shrink-0" />
        <p>
          {' '}
          / contextos /{' '}
          <span className="font-semibold text-[#1a162b] dark:text-[#fdf8ff]">
            {contexto.title}
          </span>
        </p>
      </Link>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex w-fit items-center gap-2 rounded-full bg-[#f1ebff] px-3 py-1 text-[#1a162b] dark:bg-[#241b47] dark:text-[#d0c8e4]">
              <strong>{contexto.language.code}</strong>
              <p>{contexto.language.name} </p>
              {contexto.language.accent?.name ? (
                <span>({contexto.language.accent?.name})</span>
              ) : null}
            </div>
            <span className="rounded-full bg-[#e8dcff] px-3 py-1 font-bold text-[#551ee7] dark:bg-[#7a52ff]/15 dark:text-[#7a52ff]">
              CEFR {contexto.currentLevel}
            </span>

            {isActive ?? (
              <div className="flex w-fit items-center gap-2 bg-[#10b981]/15 px-3 py-1 dark:bg-[#34d399]/15">
                <div className="size-2 animate-pulse rounded-full bg-[#10b981] dark:bg-[#34d399]" />
                <p className="text-sm font-semibold tracking-[0.44px] text-[#10b981] dark:text-[#34d399]">
                  Ativo
                </p>
              </div>
            )}
          </div>

          <ContextDetailDropdown
            handleDelete={handleDelete}
            isDeleting={isDeleting}
            slug={contexto.slug}
            title={contexto.title}
          />
        </div>

        <h1 className="text-xl font-bold tracking-[-1px] text-[#1a162b] md:text-2xl dark:text-[#fdf8ff]">
          {contexto.title}
        </h1>
      </div>
    </header>
  )
}
