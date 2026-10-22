import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/types'

interface ListContextsProps {
  currentCurrent: UserContext
  filteredContexts: UserContext[]
}

export default function ListContexts({
  currentCurrent,
  filteredContexts,
}: ListContextsProps) {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {filteredContexts.length > 0
        ? filteredContexts.map((cont) => {
            const isSelected = cont.id === currentCurrent.id

            return (
              <div
                className={cn(
                  'flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-sm transition-shadow sm:p-5',
                  isSelected &&
                    'border-primary/50 shadow-md shadow-primary/10 ring-1 ring-primary/20'
                )}
                key={cont.id}
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-bold text-2xl"
                    >
                      {cont.language.accent?.flag
                        ? cont.language.accent.flag
                        : cont.language.flag}
                    </span>
                    <div className="min-w-0">
                      <h2 className="wrap-break-word font-semibold text-base text-foreground">
                        {cont.name}
                      </h2>
                      <p className="wrap-break-word text-muted-foreground text-sm">
                        {cont.language.name}
                        {cont.language.accent?.name
                          ? ` · ${cont.language.accent.name}`
                          : null}
                      </p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      'shrink-0 rounded-full px-2.5 py-1 font-semibold text-xs',
                      cont.isActive
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {cont.isActive ? 'Ativo' : 'Inativo'}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 rounded-lg bg-muted/60 p-3 sm:grid-cols-3 sm:gap-2">
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-xs">Nível atual</p>
                    <p className="wrap-break-word font-semibold text-foreground text-sm">
                      {cont.currentLevel}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-xs">
                      Nível desejado
                    </p>
                    <p className="wrap-break-word font-semibold text-primary text-sm">
                      {cont.goalLevel}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-xs">Meta diária</p>
                    <p className="wrap-break-word font-semibold text-foreground text-sm">
                      {cont.dailyGoalChunks} chunks
                    </p>
                  </div>
                </div>

              

                {cont.interests.length > 0 && (
                  <div className="flex min-w-0 flex-wrap gap-1.5">
                    {cont.interests.map((interest) => (
                      <span
                        className="max-w-full wrap-break-word rounded-md border border-primary/15 bg-primary/10 px-2.5 py-1 text-primary text-xs"
                        key={interest}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}

                {cont.difficultyNotes.length > 0 && (
                  <div className="min-w-0">
                    <p className="mb-1.5 font-medium text-muted-foreground text-xs">
                      Pontos de atenção
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cont.difficultyNotes.map((note) => (
                        <span
                          className="max-w-full wrap-break-word rounded-md bg-muted px-2.5 py-1 text-muted-foreground text-xs"
                          key={note}
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })
        : null}
    </div>
  )
}
