import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { User } from '@/types/user'

interface DialogDeleteProps {
  handleCancel: () => void
  isOpen: boolean
  isSubmitting: boolean
  onDelete: () => void
  setIsOpen: (isOpen: boolean) => void
  user: User | null
}

export default function DialogDelete({
  handleCancel,
  isOpen,
  isSubmitting,
  onDelete,
  setIsOpen,
  user,
}: DialogDeleteProps) {
  const firstName = user?.name?.trim().toLowerCase().split(/\s+/u)[0]
  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogContent className="space-y-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirmar exclusão</DialogTitle>
          <p className="text-muted-foreground text-sm">
            Tem certeza que deseja excluir sua conta,{' '}
            <strong className="capitalize">{firstName}</strong>?
          </p>
        </DialogHeader>

        <DialogFooter className="sm:justify-between">
          <Button
            className="w-fit px-4"
            onClick={handleCancel}
            variant="outline"
          >
            Cancelar
          </Button>
          <Button
            disabled={isSubmitting}
            onClick={onDelete}
            variant="destructive"
          >
            {isSubmitting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
