'use client'

import { ChevronDown, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import useSelectLanguage from '@/hooks/use-select-language'
import { cn } from '@/lib/utils'
import InputSearch from './input-search'
import ListLanguage from './list-language'
import LoadingUserContexts from './loading-user-contexts'

interface SelectLanguageProps {
  userSlug: string
}

export default function SelectLanguage({ userSlug }: SelectLanguageProps) {
  const selectLanguageFlow = useSelectLanguage({ userSlug })

  if (selectLanguageFlow.isLoadingUserContexts) {
    return <LoadingUserContexts />
  }

  return (
    <Popover
      onOpenChange={selectLanguageFlow.setOpen}
      open={selectLanguageFlow.open}
    >
      <PopoverTrigger
        render={
          <Button
            aria-expanded={selectLanguageFlow.open}
            className="h-10 shrink-0 gap-1.5 px-2.5 sm:px-3"
            nativeButton={false}
            role="combobox"
            type="button"
            variant="popover"
          />
        }
      >
        <span className="text-xs font-extrabold tracking-tight text-zinc-600 dark:text-zinc-100">
          {selectLanguageFlow.currentContext?.language?.code || ''}
        </span>
        <span className="hidden max-w-28 truncate text-xs tracking-[0.24px] text-zinc-700 sm:inline dark:text-white">
          {selectLanguageFlow.currentContext?.language?.name || ''}
        </span>

        <ChevronDown
          className={cn(
            'text-muted-foreground h-3.5 w-3.5 shrink-0 transition-transform duration-200',
            selectLanguageFlow.open ? 'rotate-180' : ''
          )}
        />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="border-border/80 bg-popover text-popover-foreground dark:border-outline-variant/40 max-h-[min(28rem,var(--available-height))] w-[calc(100vw-2rem)] max-w-80 overflow-hidden rounded-2xl p-3 shadow-xl shadow-black/10 dark:shadow-black/40"
      >
        <div className="px-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-foreground truncate font-sans text-xs font-semibold tracking-[0.24px]">
              Meus idiomas
            </h3>
            <div className="flex shrink-0 items-center justify-center rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.44px] text-purple-800 dark:bg-violet-600/40 dark:text-violet-100">
              {selectLanguageFlow.activeContextsCount}{' '}
              {selectLanguageFlow.activeContextsCount === 1
                ? 'ativo'
                : 'ativos'}
            </div>
          </div>
          <p className="text-muted-foreground text-[11px] font-medium tracking-[0.2px]">
            Progresso e trilhas isoladas
          </p>
        </div>

        <Separator className="bg-border dark:bg-outline-variant/30 my-2" />

        <InputSearch
          searchTerm={selectLanguageFlow.searchTerm}
          setSearchTerm={selectLanguageFlow.setSearchTerm}
        />

        <div className="py-2">
          <ListLanguage
            currentContext={selectLanguageFlow.currentContext}
            filteredContexts={selectLanguageFlow.filteredContexts}
            selectedContextId={selectLanguageFlow.selectedContextId ?? ''}
            setOpen={selectLanguageFlow.setOpen}
            setSelectedContextId={selectLanguageFlow.setSelectedContextId}
          />
        </div>

        <Separator className="bg-border dark:bg-outline-variant/30 my-1" />

        <Link
          className="focus-visible:ring-ring hover:bg-muted dark:hover:bg-surface-container-high flex items-center gap-2.5 rounded-xl p-2 transition-colors outline-none focus-visible:ring-2"
          href="/contexto"
        >
          <div className="bg-primary/10 text-primary-700 dark:bg-secondary-400/10 dark:text-secondary-300 flex size-7 shrink-0 items-center justify-center rounded-full">
            <Plus className="h-4 w-4 shrink-0" />
          </div>
          <span className="text-primary-700 dark:text-secondary-300 truncate text-xs font-semibold tracking-[0.24px]">
            Adicionar ou Incubar Novo Idioma
          </span>
        </Link>
      </PopoverContent>
    </Popover>
  )
}
