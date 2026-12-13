import { CheckCircle } from 'lucide-react'
import { useCallback, useMemo } from 'react'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/user-context'

interface ListLanguageProps {
  currentContext: UserContext
  filteredContexts: UserContext[]
  selectedContextId: string
  setOpen: (open: boolean) => void
  setSelectedContextId: (selectedContextId: string) => void
}

export default function ListLanguage({
  currentContext,
  filteredContexts,
  setSelectedContextId,
  setOpen,
}: ListLanguageProps) {
  const handleSelectContext = useCallback(
    (contextId: string) => {
      setSelectedContextId(contextId)
      setOpen(false)
    },
    [setOpen, setSelectedContextId]
  )

  const contexts = useMemo(
    () =>
      filteredContexts.map((context) => ({
        ...context,
        isSelected: context.id === currentContext.id,
        onSelect: () => handleSelectContext(context.id),
      })),
    [currentContext.id, filteredContexts, handleSelectContext]
  )

  return (
    <div className="no-scrollbar max-h-48 w-full space-y-1 overflow-y-auto pr-0.5 sm:max-h-56">
      {contexts.length > 0 ? (
        contexts.map((context) => {
          const { isSelected } = context

          return (
            <button
              className={cn(
                'focus-visible:ring-ring flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border p-2 text-left transition-colors outline-none focus-visible:ring-2 sm:p-2.5',
                isSelected
                  ? 'bg-purple-100 text-purple-800 dark:border-purple-700 dark:bg-violet-600/20 dark:text-violet-100'
                  : 'hover:bg-muted border-transparent dark:hover:bg-zinc-800/70'
              )}
              key={context.id}
              onClick={context.onSelect}
              title={`Contexto do idioma ${context.language.name}`}
              type="button"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <span className="shrink-0 text-lg sm:text-xl">
                  {context.language.accent?.flag ?? context.language.code}
                </span>

                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                    <h3 className="text-heading-primary truncate text-xs font-bold tracking-[0.24px]">
                      {context.language.name}
                    </h3>

                    <div
                      className={cn(
                        'bg-muted text-muted-foreground shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-[0.44px]',
                        isSelected &&
                          'bg-primary text-primary-foreground dark:bg-secondary-400 dark:text-secondary-950'
                      )}
                    >
                      {context.goalLevel}
                    </div>
                  </div>

                  <p className="text-muted-foreground truncate text-[11px] font-medium tracking-[0.2px]">
                    {context.language.totalChunks > 0 ? (
                      <span>
                        {context.language.totalChunks}{' '}
                        {context.language.totalChunks > 1
                          ? 'chunks adicionados'
                          : 'chunk adicionado'}
                      </span>
                    ) : (
                      <span>Nenhum chunk adicionado</span>
                    )}
                  </p>
                </div>
              </div>

              {isSelected ? (
                <CheckCircle
                  aria-hidden="true"
                  className="text-primary dark:text-secondary-300 ml-1 size-4 shrink-0"
                />
              ) : null}
            </button>
          )
        })
      ) : (
        <p className="text-muted-foreground py-5 text-center text-xs">
          Nenhum idioma encontrado.
        </p>
      )}
    </div>
  )
}
