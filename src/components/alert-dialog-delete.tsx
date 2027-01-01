import { Trash2 } from 'lucide-react'
import { useCallback, useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from './ui/button'

interface AlertDialogDeleteProps {
  handleDelete: (slug: string) => void
  isDeleting: boolean
  /** Controlado: use junto com `open` (ex.: aberto a partir de um menu). */
  onOpenChange?: (open: boolean) => void
  /**
   * Se informado, o diálogo é CONTROLADO pelo pai e NÃO renderiza gatilho.
   * Necessário quando o gatilho vive dentro de um DropdownMenu: o menu fecha
   * ao clicar no item e desmonta tudo que estiver dentro dele — inclusive este
   * diálogo, que "aparecia e sumia".
   */
  open?: boolean
  slug: string
  text: string
  title?: string
}

export default function AlertDialogDelete({
  handleDelete,
  isDeleting,
  onOpenChange,
  open,
  slug,
  text,
  title,
}: AlertDialogDeleteProps) {
  const [internalOpen, setInternalOpen] = useState(false)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen

  const handleOpenChange = useCallback(
    (value: boolean) => {
      if (!isControlled) {
        setInternalOpen(value)
      }
      onOpenChange?.(value)
    },
    [isControlled, onOpenChange]
  )

  const handleConfirm = useCallback(() => {
    handleDelete(slug)
    // O AlertDialogAction do shadcn/Base UI é só um Button: não fecha sozinho.
    handleOpenChange(false)
  }, [handleDelete, handleOpenChange, slug])

  return (
    <AlertDialog onOpenChange={handleOpenChange} open={isOpen}>
      {isControlled ? null : (
        <AlertDialogTrigger
          render={
            <Button
              aria-label={`Deletar ${text}`}
              className="w-full rounded-sm"
              disabled={isDeleting}
              nativeButton={false}
              size="icon-sm"
              variant="destructive"
            />
          }
        >
          <Trash2 />
          Deletar {text}
        </AlertDialogTrigger>
      )}

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir {text}?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta ação remove “{title || text}” permanentemente e não pode ser
            desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            disabled={isDeleting}
            onClick={handleConfirm}
            variant="destructive"
          >
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
