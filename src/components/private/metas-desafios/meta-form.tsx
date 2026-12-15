import {
  AlertCircle,
  BookOpen,
  LayoutDashboard,
  Plus,
  Target,
} from 'lucide-react'
import Link from 'next/link'
import type { ChangeEvent, FormEvent } from 'react'
import { useId } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

type ObjectiveType = 'GOAL' | 'DIFFICULTY'

const TYPE_OPTIONS = [
  {
    value: 'GOAL',
    label: 'Meta',
    icon: Target,
    titlePlaceholder: 'Ex: Dominar phrasal verbs de reunião',
    descriptionPlaceholder:
      'Ex: Quero usar phrasal verbs com naturalidade em reuniões...',
    checked:
      'has-checked:border-purple-600/60 has-checked:bg-purple-500/15 has-checked:text-purple-950 dark:has-checked:border-violet-400/50 dark:has-checked:bg-violet-500/25 dark:has-checked:text-violet-100',
  },
  {
    value: 'DIFFICULTY',
    label: 'Dificuldade',
    icon: AlertCircle,
    titlePlaceholder: 'Ex: Preposições de tempo (in/on/at)',
    descriptionPlaceholder:
      'Ex: Tenho dificuldade em diferenciar in/on em contextos temporais...',
    checked:
      'has-checked:border-rose-500/50 has-checked:bg-rose-500/12 has-checked:text-rose-900 dark:has-checked:border-rose-400/40 dark:has-checked:bg-rose-500/15 dark:has-checked:text-rose-200',
  },
] as const

const navLinkClass = cn(
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-transparent px-3',
  'text-muted-foreground text-xs font-semibold transition-all',
  'hover:text-foreground hover:border-purple-500/30 hover:bg-purple-500/10',
  'focus-visible:ring-ring outline-none focus-visible:ring-2'
)

const fieldClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 rounded-xl text-xs sm:text-sm'

export interface MetaFormProps {
  description: string
  embedded?: boolean
  handleSubmit: (e: FormEvent) => unknown
  isCreating: boolean
  onCancel?: () => void
  setDescription: (description: string) => void
  setTitle: (title: string) => void
  setType: (type: ObjectiveType) => void
  title: string
  type: ObjectiveType
}

export default function MetaForm({
  description,
  embedded,
  handleSubmit,
  isCreating,
  setDescription,
  setTitle,
  setType,
  title,
  type,
  onCancel,
}: MetaFormProps) {
  const id = useId()
  const current = TYPE_OPTIONS.find((o) => o.value === type) ?? TYPE_OPTIONS[0]

  function handleTypeChange(e: ChangeEvent<HTMLInputElement>) {
    setType(e.currentTarget.value as ObjectiveType)
  }

  function handleTitleChange(e: ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value)
  }

  function handleDescriptionChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setDescription(e.target.value)
  }

  const canSubmit =
    !isCreating && title.trim() !== '' && description.trim() !== ''

  const submitButton = (
    <Button
      className="h-10 w-full cursor-pointer gap-1.5 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition-all hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:text-sm"
      disabled={!canSubmit}
      type="submit"
    >
      <Plus aria-hidden="true" className="size-4 shrink-0" />
      <span>{isCreating ? 'Salvando...' : 'Adicionar'}</span>
    </Button>
  )

  return (
    <form
      className={cn(
        'w-full space-y-4',
        embedded
          ? ''
          : 'border-border/80 bg-card rounded-3xl border p-4 sm:p-5 dark:border-zinc-800/90'
      )}
      onSubmit={handleSubmit}
    >
      {embedded ? null : (
        <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight">
          Novo registro
        </h2>
      )}

      <div
        aria-label="Tipo de registro"
        className="border-border/80 bg-muted/60 grid grid-cols-2 gap-1.5 rounded-2xl border p-1 dark:border-zinc-800/80 dark:bg-zinc-900/70"
        role="radiogroup"
      >
        {TYPE_OPTIONS.map(({ value, label, icon: Icon, checked }) => (
          <label
            className={cn(
              'text-muted-foreground has-focus-visible:ring-ring flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-transparent text-xs font-semibold transition-all outline-none has-focus-visible:ring-2 sm:text-sm',
              checked
            )}
            key={value}
          >
            <input
              checked={type === value}
              className="sr-only"
              name={`${id}-type`}
              onChange={handleTypeChange}
              type="radio"
              value={value}
            />
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span>{label}</span>
          </label>
        ))}
      </div>

      <div className="space-y-1.5">
        <Label
          className="text-card-foreground text-xs font-semibold"
          htmlFor={`${id}-title`}
        >
          Título
        </Label>
        <Input
          className={cn(fieldClass, 'h-10')}
          id={`${id}-title`}
          onChange={handleTitleChange}
          placeholder={current.titlePlaceholder}
          required
          value={title}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          className="text-card-foreground text-xs font-semibold"
          htmlFor={`${id}-description`}
        >
          Descrição
        </Label>
        <Textarea
          className={cn(fieldClass, 'min-h-20 resize-none leading-relaxed')}
          id={`${id}-description`}
          onChange={handleDescriptionChange}
          placeholder={current.descriptionPlaceholder}
          required
          value={description}
        />
      </div>

      {embedded ? (
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            className="h-9 cursor-pointer rounded-xl px-4 text-xs font-semibold"
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancelar
          </Button>

          {submitButton}
        </div>
      ) : (
        <div className="border-border/70 flex flex-col-reverse gap-2.5 border-t pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Atalhos" className="flex items-center gap-1">
            <Link className={navLinkClass} href="/dashboard">
              <LayoutDashboard
                aria-hidden="true"
                className="size-3.5 shrink-0"
              />
              <span>Dashboard</span>
            </Link>
            <Link className={navLinkClass} href="/central-de-aprendizado">
              <BookOpen aria-hidden="true" className="size-3.5 shrink-0" />
              <span>Praticar</span>
            </Link>
          </nav>

          {submitButton}
        </div>
      )}
    </form>
  )
}
