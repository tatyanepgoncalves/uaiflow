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
  const activeContextsCount = listContexts.filter(
    (context) => context.isActive
  ).length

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
            className="border-border bg-card text-foreground hover:border-primary/30 hover:bg-muted aria-expanded:border-primary/40 aria-expanded:bg-muted dark:border-outline-variant/40 dark:bg-surface-container-low dark:hover:bg-surface-container dark:aria-expanded:bg-surface-container h-10 gap-2 rounded-xl border px-3 shadow-sm transition-colors"
            role="combobox"
            type="button"
            variant="popover"
          />
        }
      >
        <span className="text-xs font-extrabold tracking-tight text-neutral-600 dark:text-neutral-100">
          {currentContext?.language?.code || ''}
        </span>
        <span className="text-xs tracking-[0.24px] text-neutral-700 dark:text-white">
          {currentContext?.language?.name || ''}
        </span>

        <ChevronDown
          className={cn(
            'text-muted-foreground h-3.5 w-3.5 transition-transform duration-200',
            open ? 'rotate-180' : ''
          )}
        />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="border-border/80 bg-popover text-popover-foreground dark:border-outline-variant/40 max-h-[min(28rem,var(--available-height))] w-70 overflow-hidden rounded-2xl p-3 shadow-xl shadow-black/10 md:w-80 dark:shadow-black/40"
      >
        {/* Cabeçalho */}
        <div className="px-1">
          <div className="flex items-center justify-between">
            <h3 className="text-heading-primary font-sans text-xs font-semibold tracking-[0.24px]">
              Meus idiomas
            </h3>
            <div className="border-primary/20 bg-primary/10 text-primary-700 dark:border-secondary-400/25 dark:bg-secondary-400/10 dark:text-secondary-200 flex items-center justify-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.44px]">
              {activeContextsCount}{' '}
              {activeContextsCount === 1 ? 'ativo' : 'ativos'}
            </div>
          </div>
          <p className="text-muted-foreground text-[11px] font-medium tracking-[0.2px]">
            Progresso e trilhas isoladas
          </p>
        </div>

        <Separator className="bg-border dark:bg-outline-variant/30 my-2" />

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

        <Separator className="bg-border dark:bg-outline-variant/30 my-1" />

        {/* Ação de Adicionar / Incubadora */}
        <Link
          className="focus-visible:ring-ring hover:bg-muted dark:hover:bg-surface-container-high flex items-center gap-2.5 rounded-xl p-2 transition-colors outline-none focus-visible:ring-2"
          href="/contexto"
        >
          <div className="bg-primary/10 text-primary-700 dark:bg-secondary-400/10 dark:text-secondary-300 flex size-7 items-center justify-center rounded-full">
            <Plus className="h-4 w-4 shrink-0" />
          </div>
          <span className="text-primary-700 dark:text-secondary-300 text-xs font-semibold tracking-[0.24px]">
            Adicionar ou Incubiar Novo Idioma
          </span>
        </Link>
      </PopoverContent>
    </Popover>
  )
}
