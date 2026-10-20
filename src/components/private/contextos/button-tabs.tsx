import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ButtonTabsProps {
  className?: string
  handleBackTab?: () => void
  handleNextTab?: () => void
  isLastTab: boolean
  isNextDisabled: boolean
}

export default function ButtonTabs({
  handleBackTab,
  handleNextTab,
  isNextDisabled,
  className,
  isLastTab,
}: ButtonTabsProps) {
  return (
    <div className={cn('flex items-center justify-between pt-2', className)}>
      {handleBackTab ? (
        <Button
          className="h-10 border-input bg-card px-7 py-4 font-bold text-foreground text-sm hover:bg-accent hover:text-accent-foreground"
          onClick={handleBackTab}
          type="button"
        >
          Voltar
        </Button>
      ) : (
        <div />
      )}

      <Button
        className="h-10 rounded-xl bg-[#551EE7] px-6 font-bold text-white text-xs shadow-[#551EE7]/20 shadow-lg transition-all hover:bg-[#4412c9] sm:text-sm dark:text-white"
        disabled={isNextDisabled}
        onClick={handleNextTab}
        type="button"
      >
        <span>{isLastTab ? 'Finalizar' : 'Avançar'}</span>
        <ChevronRight className="ml-1 h-4 w-4" />
      </Button>
    </div>
  )
}
