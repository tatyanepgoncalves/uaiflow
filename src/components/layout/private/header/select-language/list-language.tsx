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
    <div className="no-scrollbar max-h-48 w-full space-y-1.5 overflow-y-auto">
      {contexts.length > 0 ? (
        contexts.map((context) => {
          const { isSelected } = context

          return (
            <button
              className={cn(
                'flex w-full cursor-pointer items-center justify-between rounded-xl p-2.5 text-left transition-all duration-200',
                isSelected
                  ? 'border border-[#7A52FF]/40 bg-[#7A52FF]/15 dark:border-[#7A52FF]/35 dark:bg-[#7A52FF]/20'
                  : 'border border-transparent hover:bg-zinc-100 dark:hover:bg-white/5'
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
                    <h3 className="font-bold text-xs text-zinc-900 tracking-[0.24px] dark:text-zinc-50">
                      {context.language.name} {context.language.accent?.flag}
                    </h3>

                    <div
                      className={cn(
                        'rounded bg-zinc-200 px-1.5 py-0.5 font-bold text-[10px] text-zinc-700 tracking-[0.44px] dark:bg-[#241A45] dark:text-[#A59CB8]',
                        isSelected &&
                          'bg-[#7A52FF] text-white dark:bg-[#7A52FF] dark:text-[#D4BBFF]'
                      )}
                    >
                      {context.goalLevel}
                    </div>
                  </div>

                  <p className="font-semibold text-[11px] text-zinc-500 tracking-[0.44px] dark:text-[#CABEFF]">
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
                <div>
                  <CheckCircle className="h-4 w-4 shrink-0 text-[#7A52FF] dark:text-[#B892FF]" />
                </div>
              ) : null}
            </button>
          )
        })
      ) : (
        <p className="py-4 text-center text-xs text-zinc-500">
          Nenhum idioma encontrado.
        </p>
      )}
    </div>
  )
}
