'use client'

import { ChevronDown, Plus } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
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
import InputSearch from './input-search'
import ListLanguage from './list-language'
import LoadingUserContexts from './loading-user-contexts'

interface SelectLanguageProps {
  userSlug: string
}

export default function SelectLanguage({ userSlug }: SelectLanguageProps) {
  const { userContexts, isErrorUserContexts, isLoadingUserContexts } =
    useContexts(userSlug)
  const { listContexts } = useListContexts({ contexts: userContexts })

  const {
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
    listContexts.find((item) => item.isActive) ||
    listContexts[0]

  useEffect(() => {
    if (isLoadingUserContexts || isErrorUserContexts) {
      return
    }

    const selectedContextExists = listContexts.some(
      (context) => context.id === selectedContextId
    )
    if (selectedContextExists) {
      return
    }

    const defaultContext =
      listContexts.find((context) => context.isActive) || listContexts[0]
    setSelectedContextId(defaultContext?.id ?? null)
  }, [
    isLoadingUserContexts,
    isErrorUserContexts,
    listContexts,
    selectedContextId,
    setSelectedContextId,
  ])

  // Filtro de idiomas dinâmico pelo termo de busca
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
            className="flex h-10 items-center gap-2"
            role="combobox"
            type="button"
            variant="popoverContext"
          />
        }
      >
        <span className="font-medium text-xs text-zinc-700 dark:text-zinc-400">
          {currentContext?.language?.code || ''}
        </span>
        <span className="font-semibold text-xs text-zinc-900 tracking-[0.24px] dark:text-white">
          {currentContext?.language?.name || ''}
        </span>
        <div className="hidden items-center justify-center rounded-sm border border-[#7A52FF]/40 bg-[#7A52FF]/25 px-1.5 py-0.5 font-bold text-[#7A52FF] text-[11px] tracking-[0.44px] md:flex dark:text-[#CBB1FB]">
          {currentContext?.goalLevel || ''}
        </div>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-zinc-400 transition-transform duration-200',
            open ? 'rotate-180' : ''
          )}
        />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="z-50 w-70 rounded-2xl border border-zinc-200 bg-white p-3 text-zinc-900 shadow-2xl backdrop-blur-2xl md:w-80 dark:border-[#ab55f7]/20 dark:bg-[#15102a] dark:text-white"
      >
        {/* Cabeçalho */}
        <div className="px-1">
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-semibold text-xs text-zinc-900 tracking-[0.24px] dark:text-white">
              Meus idiomas
            </h3>
            <div className="flex items-center justify-center rounded-full border border-[#7A52FF]/40 bg-[#7A52FF]/25 px-2 py-0.5 font-bold text-[#7A52FF] text-[10px] tracking-[0.44px] dark:text-[#CBB1FB]">
              {listContexts.filter((ctx) => ctx.isActive === true).length}{' '}
              {listContexts.filter((ctx) => ctx.isActive === true).length === 1
                ? 'ativo'
                : 'ativos'}
            </div>
          </div>
          <p className="font-semibold text-[11px] text-zinc-500 tracking-[0.44px] dark:text-[#CABEFF]">
            Progresso e trilhas isoladas
          </p>
        </div>

        <Separator className="my-2 bg-zinc-200 dark:bg-white/10" />

        {/* Input de Pesquisa integrado */}
        <InputSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <div className="py-2">
          <ListLanguage
            currentContext={currentContext}
            filteredContexts={filteredContexts}
            selectedContextId={selectedContextId ?? ''}
            setOpen={setOpen}
            setSelectedContextId={setSelectedContextId}
          />
        </div>

        <Separator className="my-1 bg-zinc-200 dark:bg-white/10" />

        {/* Ação de Adicionar / Incubadora */}
        <Link
          className="flex items-center gap-2.5 rounded-xl p-2 transition-colors hover:bg-zinc-100 dark:hover:bg-white/5"
          href="/contexto"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500/20 text-[#7A52FF] dark:text-[#B892FF]">
            <Plus className="h-4 w-4 shrink-0" />
          </div>
          <span className="font-semibold text-[#7A52FF] text-xs tracking-[0.24px] dark:text-[#B892FF]">
            Adicionar ou Incubiar Novo Idioma
          </span>
        </Link>
      </PopoverContent>
    </Popover>
  )
}
