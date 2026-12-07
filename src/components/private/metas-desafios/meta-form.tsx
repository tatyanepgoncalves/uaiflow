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
      'Ex: Quero usar phrasal verbs com naturalidade em reuniões de negócios...',
    checked:
      'has-checked:bg-primary-100 has-checked:text-primary-800 dark:has-checked:bg-secondary-600/40 dark:has-checked:text-secondary-100',
  },
  {
    value: 'DIFFICULTY',
    label: 'Dificuldade',
    icon: AlertCircle,
    titlePlaceholder: 'Ex: Preposições de tempo (in/on/at)',
    descriptionPlaceholder:
      'Ex: Tenho dificuldade em diferenciar in/on em contextos temporais...',
    checked: 'has-checked:bg-destructive/10 has-checked:text-destructive',
  },
] as const

const navLinkClass = cn(
  'inline-flex h-11 items-center justify-center gap-2 rounded-full px-4',
  'text-description-primary text-sm font-medium transition-colors',
  'hover:bg-surface-container hover:text-heading-primary',
  'focus-visible:ring-ring outline-none focus-visible:ring-2'
)

const fieldClass =
  'bg-surface-container border-transparent text-sm focus-visible:ring-2'

export interface MetaFormProps {
  description: string
  embedded?: boolean
  handleSubmit: (e: FormEvent) => void | Promise<unknown>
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

  return (
    <form
      className={cn(
        'space-y-5',
        embedded ? '' : 'bg-card rounded-2xl p-5 md:p-6'
      )}
      onSubmit={handleSubmit}
    >
      {embedded ? null : (
        <h2 className="font-heading text-heading-primary text-lg font-bold">
          Adicionar novo registro
        </h2>
      )}

      {/* Tipo */}
      <div
        aria-label="Tipo de registro"
        className="bg-surface-container grid grid-cols-2 gap-1 rounded-xl p-1"
        role="radiogroup"
      >
        {TYPE_OPTIONS.map(({ value, label, icon: Icon, checked }) => (
          <label
            className={cn(
              'text-description-primary has-focus-visible:ring-ring flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors has-focus-visible:ring-2',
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
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </label>
        ))}
      </div>

      <div className="space-y-1.5">
        <Label
          className="text-heading-primary text-sm font-medium"
          htmlFor={`${id}-title`}
        >
          Título
        </Label>
        <Input
          className={fieldClass}
          id={`${id}-title`}
          onChange={handleTitleChange}
          placeholder={current.titlePlaceholder}
          required
          value={title}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          className="text-heading-primary text-sm font-medium"
          htmlFor={`${id}-description`}
        >
          Descrição
        </Label>
        <Textarea
          className={cn(fieldClass, 'min-h-28')}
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
            className="h-11 rounded-full px-6"
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancelar
          </Button>

          <Button
            className="text-primary-foreground h-11 w-full rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover) disabled:opacity-50 sm:w-auto"
            disabled={!(isCreating && title.trim() && description.trim())}
            type="submit"
          >
            <Plus aria-hidden="true" className="mr-2 size-4" />
            {isCreating ? 'Salvando...' : 'Adicionar'}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Atalhos" className="flex items-center gap-1">
            <Link className={navLinkClass} href="/dashboard">
              <LayoutDashboard aria-hidden="true" className="size-4" />
              Dashboard
            </Link>
            <Link className={navLinkClass} href="/central-de-aprendizado">
              <BookOpen aria-hidden="true" className="size-4" />
              Praticar
            </Link>
          </nav>

          <Button
            className="text-primary-foreground h-11 w-full rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover) disabled:opacity-50 sm:w-auto"
            disabled={!(isCreating && title.trim() && description.trim())}
            type="submit"
          >
            <Plus aria-hidden="true" className="mr-2 size-4" />
            {isCreating ? 'Salvando...' : 'Adicionar'}
          </Button>
        </div>
      )}
    </form>
  )
}
