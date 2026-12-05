import { ChevronRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ButtonTabsProps {
  className?: string
  handleBackTab?: () => void
  handleNextTab?: () => void
  isLastTab: boolean
  isNextDisabled: boolean
  isSubmitting?: boolean
  submitLabel?: string
}

export default function ButtonTabs({
  className,
  handleBackTab,
  handleNextTab,
  isLastTab,
  isNextDisabled,
  isSubmitting = false,
  submitLabel = 'Finalizar',
}: ButtonTabsProps) {
  return (
    <div
      className={cn('flex items-center justify-between gap-3 pt-2', className)}
    >
      {handleBackTab ? (
        <Button
          className="text-description-primary hover:bg-surface-container hover:text-heading-primary h-11 rounded-full px-6"
          onClick={handleBackTab}
          type="button"
          variant="ghost"
        >
          Voltar
        </Button>
      ) : (
        <div />
      )}

      <Button
        aria-busy={isSubmitting}
        className="text-primary-foreground h-11 rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover) disabled:opacity-50"
        disabled={isNextDisabled || isSubmitting}
        onClick={handleNextTab}
        type="button"
      >
        {isSubmitting ? (
          <>
            Criando contexto...
            <Loader2 aria-hidden="true" className="ml-1 size-4 animate-spin" />
          </>
        ) : (
          <>
            {isLastTab ? submitLabel : 'Avançar'}
            <ChevronRight aria-hidden="true" className="ml-1 size-4" />
          </>
        )}
      </Button>
    </div>
  )
}
