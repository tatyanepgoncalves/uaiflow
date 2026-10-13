'use client'

import { ChevronDown, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import useContexts from '@/hooks/contexts/use-contexts'
import useListContexts from '@/hooks/contexts/use-list-contexts'
import useModalContext from '@/hooks/contexts/use-modal-context'
import { cn } from '@/lib/utils'
import ListLanguage from './list-language'
import LoadingUserContexts from './loading-user-contexts'

interface SelectLanguageProps {
  userId: string
}

export default function SelectLanguage({ userId }: SelectLanguageProps) {
  const { userContexts, isLoadingUserContexts } = useContexts(userId)
  const { listContexts } = useListContexts({ contexts: userContexts })
  const [isOpen, setIsOpen] = useState(false)

  console.log(listContexts)

  const {
    isModalOpen,
    setIsModalOpen,
    open,
    setOpen,
    selectedContextId,
    setSelectedContextId,
    searchTerm,
    setSearchTerm,
  } = useModalContext()

  // Contexto selecionado (ou o primeiro como padrão)
  const currentContext =
    listContexts.find((item) => item.id === selectedContextId) ||
    listContexts[0]

  // Filtro de idiomas
  const filteredContexts = listContexts.filter((item) =>
    item.language.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (isLoadingUserContexts) {
    return <LoadingUserContexts />
  }

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        render={
          <Button
            aria-expanded={open}
            className="flex items-center gap-2"
            role="combobox"
            type="button"
            variant="popoverContext"
          />
        }
      >
        <span className="font-medium text-xs text-zinc-500">
          {currentContext.language.code}
        </span>
        <span className="font-semibold text-xs tracking-[0.24px] dark:text-white">
          {currentContext.language.name}
        </span>
        <div className="flex items-center justify-center rounded-sm border border-[#7A52FF]/40 bg-[#7A52FF]/25 px-1.5 py-1 font-bold text-[#CBB1FB] text-[11px] tracking-[0.44px]">
          {currentContext.goalLevel}
        </div>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-zinc-400 transition-transform duration-200',
            isOpen ? 'rotate-180' : ''
          )}
        />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="z-50 w-80 rounded-2xl border py-3 text-white shadow-[0,12px,36px,0,rgba(0,0,0,0.7)] backdrop-blur-2xl dark:border-[#ab55f7]/20 dark:bg-[#15102a]"
      >
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-semibold text-xs text-zinc-900 tracking-[0.24px] dark:text-white">
              Meus idiomas
            </h3>
            <div className="flex items-center justify-center rounded-full border border-[#7A52FF]/40 bg-[#7A52FF]/25 px-2 py-1 font-bold text-[#CBB1FB] text-[10px] tracking-[0.44px]">
              {listContexts.filter((ctx) => ctx.isActive === true).length}{' '}
              {listContexts.filter((ctx) => ctx.isActive === true).length === 1
                ? 'ativo'
                : 'ativos'}
            </div>
          </div>
          <p className="font-semibold text-[11px] text-text-tertiary tracking-[0.44px]">
            Progresso e trilhas isoladas
          </p>
        </div>

        <Separator className="my-1.5 bg-white/10" />

        <ListLanguage
          currentContext={currentContext}
          filteredContexts={filteredContexts}
          selectedContextId={selectedContextId}
          setOpen={setIsOpen}
          setSelectedContextId={setSelectedContextId}
        />
        <Separator className="my-1.5 bg-white/10" />

        {/* Ação de Adicionar / Incubadora */}
        <Link className="flex items-center gap-2" href="/contexto">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-chart-1/25 text-pink-glow-foreground dark:border dark:border-nav-link-active/35 dark:bg-nav-link-active/45 dark:text-[#B892FF]">
            <Plus className="h-4 w-4 shrink-0" />
          </div>
          <span className="font-semibold text-xs tracking-[0.24px] dark:text-[#B892FF]">
            Adicionar ou Incubiar Novo Idioma
          </span>
        </Link>
      </PopoverContent>
    </Popover>
  )
}
