import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ButtonTabsProps {
  className?: string
  handleBackTab?: () => void
  handleNextTab?: () => void
  handleResetDraft?: () => void
  isLastTab: boolean
  isNextDisabled: boolean
  isSubmitting?: boolean
}

export default function ButtonTabs({
  className,
  handleBackTab,
  handleNextTab,
  isLastTab,
  isNextDisabled,
  isSubmitting,
  handleResetDraft,
}: ButtonTabsProps) {
  return (
    <div
      className={cn('flex items-center justify-between gap-3 pt-2', className)}
    >
      {handleBackTab ? (
        <Button
          className="border-border/90 text-muted-foreground hover:text-foreground h-11 cursor-pointer gap-1.5 rounded-xl px-5 text-xs font-semibold transition-all hover:border-purple-500/35 hover:bg-purple-500/10 sm:text-sm dark:border-zinc-800/90"
          disabled={isSubmitting}
          nativeButton={true}
          onClick={handleBackTab}
          type="button"
          variant="outline"
        >
          <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
          <span>Voltar</span>
        </Button>
      ) : (
        <div />
      )}

      <div className="space-x-3">
        <Button
          className="text-muted-foreground hover:text-destructive cursor-pointer rounded-xl text-xs font-semibold sm:text-sm"
          disabled={isSubmitting}
          nativeButton={true}
          onClick={handleResetDraft}
          size="sm"
          type="button"
          variant="ghost"
        >
          Limpar
        </Button>

        <Button
          aria-busy={isSubmitting}
          className="h-11 cursor-pointer gap-1.5 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition-all hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
          disabled={isNextDisabled || isSubmitting}
          nativeButton={true}
          onClick={handleNextTab}
          type="button"
        >
          {isSubmitting ? 'Criando contexto...' : null}
          {!isSubmitting && isLastTab ? 'Finalizar' : 'Avançar'}
        </Button>
      </div>
    </div>
  )
}
