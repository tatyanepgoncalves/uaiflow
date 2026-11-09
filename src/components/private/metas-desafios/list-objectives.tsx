import { AlertCircle, CheckCircle2, Target } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Objectives } from '@/types/objectives'

interface ListObjectivesProps {
  objectives: Objectives[]
}

export default function ListObjectives({ objectives }: ListObjectivesProps) {
  return (
    <div className="grid gap-4">
      {objectives.map((obj: any) => (
        <div
          className="flex items-start justify-between gap-4 rounded-3xl border border-input p-6 shadow-xs transition-all hover:shadow-md"
          key={obj.id}
        >
          <div className="flex items-start gap-3.5">
            <div
              className={cn(
                'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl',
                {
                  'bg-destructive/10 text-destructive':
                    obj.type === 'DIFFICULTY',
                  'bg-primary/10 text-primary': obj.type === 'GOAL',
                }
              )}
            >
              {obj.type === 'GOAL' ? (
                <Target className="size-5" />
              ) : (
                <AlertCircle className="size-5" />
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 font-bold text-[10px] uppercase tracking-wider',
                    {
                      'bg-destructive/10 text-destructive':
                        obj.type === 'DIFFICULTY',
                      'bg-primary/10 text-primary': obj.type === 'GOAL',
                    }
                  )}
                >
                  {obj.type === 'GOAL' ? 'Meta' : 'Dificuldade'}
                </span>
                <span className="font-mono text-muted-foreground text-xs">
                  {new Date(obj.createdAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <p className="font-medium text-description text-sm sm:text-base">
                {obj.description}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-3 py-1 font-bold text-success text-xs">
            <CheckCircle2 className="size-3.5" /> {obj.status}
          </div>
        </div>
      ))}
    </div>
  )
}
