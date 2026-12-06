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
    <div className="no-scrollbar max-h-52 w-full space-y-1 overflow-y-auto pr-0.5">
      {contexts.length > 0 ? (
        contexts.map((context) => {
          const { isSelected } = context

          return (
            <button
              className={cn(
                'focus-visible:ring-ring flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition-colors outline-none focus-visible:ring-2',
                isSelected
                  ? 'border-primary/30 bg-primary/10 dark:border-secondary-400/40 dark:bg-secondary-400/10'
                  : 'hover:bg-muted dark:hover:bg-surface-container-high border-transparent'
              )}
              key={context.id}
              onClick={context.onSelect}
              title={`Contexto do idioma ${context.language.name}`}
              type="button"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">
                  {context.language.accent?.flag ?? context.language.code}
                </span>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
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

                  <p className="text-muted-foreground text-[11px] font-medium tracking-[0.2px]">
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
                  className="text-primary dark:text-secondary-300 ml-2 size-4 shrink-0"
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
