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
          className="border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground h-10 px-7 py-4 text-sm font-bold"
          onClick={handleBackTab}
          type="button"
        >
          Voltar
        </Button>
      ) : (
        <div />
      )}

      <Button
        className="h-10 rounded-xl bg-[#551EE7] px-6 text-xs font-bold text-white shadow-lg shadow-[#551EE7]/20 transition-all hover:bg-[#4412c9] sm:text-sm dark:text-white"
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
