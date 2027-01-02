import { cn } from 'cn'
import { BadgeCheck, Loader2, Trash2 } from 'lucide-react'
import type { ChangeEvent, CSSProperties, MouseEvent } from 'react'
import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import useDeleteLanguage from '@/hooks/contexts/criar-contexto/use-delete-language'
import type { LanguageItem } from '@/services/languages-service'

interface LanguageListItemProps {
  index: number
  isChecked: boolean
  language: LanguageItem
  name: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onDeleted?: (slug: string) => void
}

export default function LanguageListItem({
  index,
  isChecked,
  language,
  name,
  onChange,
  onDeleted,
}: LanguageListItemProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const { mutation } = useDeleteLanguage(language.slug)

  const handleOpenConfirm = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    setIsConfirmOpen(true)
  }

  const handleConfirmDelete = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()

    mutation.mutate(undefined, {
      onSuccess: () => {
        setIsConfirmOpen(false)
        onDeleted?.(language.slug)
      },
    })
  }

  return (
    <>
      <div
        className={cn(
          'animate-fade-up has-focus-visible:ring-ring flex items-center gap-1 rounded-full border pr-1.5 text-xs transition-colors',
          isChecked
            ? 'text-foreground border-purple-600/60 bg-purple-500/12 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-zinc-200'
            : 'border-border/80 bg-muted/40 text-muted-foreground hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:bg-zinc-900/55 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
        )}
        style={{ '--delay': `${index * 60}ms` } as CSSProperties}
      >
        <label className="flex cursor-pointer items-center py-1 pl-2.5">
          <Badge className="flex cursor-pointer gap-1 border-0 bg-transparent p-0 text-xs shadow-none">
            <input
              checked={isChecked}
              className="peer sr-only"
              name={name}
              onChange={onChange}
              type="radio"
              value={language.code}
            />

            <h3 className="font-mono text-xs font-bold tracking-tight text-purple-700 dark:text-violet-300">
              {language.code}
            </h3>
            <span>{language.name}</span>

            <BadgeCheck
              aria-hidden="true"
              className={cn(
                'size-4 shrink-0 text-purple-600 transition-opacity dark:text-violet-300',
                isChecked ? 'opacity-100' : 'hidden opacity-0'
              )}
            />
          </Badge>
        </label>

        <button
          aria-label={`Excluir idioma ${language.name}`}
          className="text-muted-foreground hover:bg-destructive/15 hover:text-destructive flex size-6 cursor-pointer items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          disabled={mutation.isPending}
          onClick={handleOpenConfirm}
          type="button"
        >
          <Trash2 aria-hidden="true" className="size-3.5" />
        </button>
      </div>

      <AlertDialog onOpenChange={setIsConfirmOpen} open={isConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir idioma {language.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              O idioma <strong>{language.code}</strong> ({language.name}) será
              removido da lista. Essa ação não poderá ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={mutation.isPending}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={mutation.isPending}
              onClick={handleConfirmDelete}
            >
              {mutation.isPending ? (
                <>
                  <Loader2
                    aria-hidden="true"
                    className="mr-2 size-4 animate-spin"
                  />
                  Excluindo...
                </>
              ) : (
                'Excluir idioma'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
