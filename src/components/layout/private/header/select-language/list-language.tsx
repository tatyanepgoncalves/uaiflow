import { CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/types'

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
  return (
    <div className="max-h-48 w-full space-y-3 overflow-y-auto">
      {filteredContexts.length > 0 ? (
        filteredContexts.map((context) => {
          const isSelected = context.id === currentContext.id

          return (
            <div
              className={cn(
                'flex w-full cursor-pointer items-center justify-between rounded-[8px] p-2',
                isSelected
                  ? 'border dark:border-[#7A52FF]/35 dark:bg-[#7A52FF]/20'
                  : 'hover:dark:border-[#7A52FF]/45 hover:dark:bg-[#7A52FF]/30'
              )}
              key={context.id}
              onClick={() => {
                setSelectedContextId(context.id)
                setOpen(false)
              }}
            >
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-lg text-zinc-200">
                  {context.language.flag}
                </h3>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xs tracking-[0.24px]">
                      {context.language.name} {context.language.accent.flag}
                    </h3>

                    <div
                      className={cn(
                        'px-1.5 py-1 font-bold text-[11px] tracking-[0.44px] dark:bg-[#241A45] dark:text-[#A59CB8]',
                        isSelected && 'dark:text-[#D4BBFF]'
                      )}
                    >
                      {context.goalLevel}
                    </div>
                  </div>

                  <p className="font-semibold text-[11px] tracking-[0.44px] dark:text-[#CABEFF]">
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

              {isSelected && (
                <div className="">
                  <CheckCircle className="h-4 w-4 shrink-0 dark:text-[#B892FF]" />
                </div>
              )}
            </div>
          )
        })
      ) : (
        <p className="py-3 text-center text-xs text-zinc-500">
          Nenhum idioma encontrado.
        </p>
      )}
    </div>
  )
}
