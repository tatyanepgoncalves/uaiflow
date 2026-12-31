import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ButtonsFooterProps {
  isSubmitting: boolean
  setIsOpen: (isOpen: boolean) => void
}

export default function ButtonsFooter({
  isSubmitting,
  setIsOpen,
}: ButtonsFooterProps) {
  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="border-border/70 flex flex-col-reverse gap-2.5 border-t pt-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
      <Button
        className="border-border/90 h-11 w-full rounded-xl px-5 text-xs font-semibold hover:bg-purple-500/10 sm:w-auto sm:text-sm"
        nativeButton={false}
        onClick={handleClose}
        type="button"
        variant="outline"
      >
        Cancelar
      </Button>

      <Button
        className="h-11 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 text-xs font-semibold text-white shadow-md shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] sm:w-auto sm:text-sm"
        form="add-chunk-form"
        nativeButton={false}
        type="submit"
      >
        <span>Salvar e Ancorar Bloco</span>
        <Sparkles aria-hidden="true" className="size-4 shrink-0" />
        <span>{isSubmitting ? 'Salvando...' : 'Salvar'}</span>
      </Button>
    </div>
  )
}
