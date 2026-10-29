import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ButtonsFooterProps {
  setIsOpen: (isOpen: boolean) => void
}

export default function ButtonsFooter({ setIsOpen }: ButtonsFooterProps) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2">
      <Button
        className="h-11 rounded-full border-zinc-300 px-6 text-xs sm:text-sm dark:border-zinc-700 dark:bg-transparent dark:text-zinc-300"
        onClick={() => setIsOpen(false)}
        type="button"
        variant="outline"
      >
        Cancelar
      </Button>

      <Button
        className="h-11 rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] px-6 font-semibold text-white text-xs shadow-[#6E44FF]/30 shadow-md transition-all hover:opacity-90 active:scale-95 sm:text-sm"
        onClick={() => {
          // Lógica final de salvamento do chunk
          setIsOpen(false)
        }}
        type="button"
      >
        <span>Salvar e Ancorar Chunk</span>
        <Sparkles className="ml-1.5 h-3.5 w-3.5" />
      </Button>
    </div>
  )
}
