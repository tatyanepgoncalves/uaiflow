import { EllipsisVertical, Trash2 } from 'lucide-react'
import { useCallback, useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import AlertDialogDelete from '../alert-dialog-delete'

interface ContextDetailDropdownProps {
  handleDelete: (slug: string) => void
  isDeleting: boolean
  slug: string
  title: string
}

export default function ContextDetailDropdown({
  handleDelete,
  isDeleting,
  slug,
  title,
}: ContextDetailDropdownProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const openDelete = useCallback(() => setIsDeleteOpen(true), [])

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Mais ações do contexto"
          className="hover:bg-accent focus-visible:ring-ring rounded-md p-2 transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          <EllipsisVertical
            aria-hidden="true"
            className="text-muted-foreground size-4 shrink-0"
          />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="border-input sm:w-50">
          {/* O item só ABRE o diálogo. O diálogo fica FORA do menu: se ficasse
              dentro, seria desmontado junto com o menu ao fechar. */}
          <DropdownMenuItem
            className="text-destructive focus:text-destructive gap-2"
            onClick={openDelete}
          >
            <Trash2 aria-hidden="true" className="size-4" />
            Deletar contexto
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialogDelete
        handleDelete={handleDelete}
        isDeleting={isDeleting}
        onOpenChange={setIsDeleteOpen}
        open={isDeleteOpen}
        slug={slug}
        text="contexto"
        title={title}
      />
    </>
  )
}
