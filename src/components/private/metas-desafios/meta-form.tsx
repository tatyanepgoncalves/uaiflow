import {
  BookOpen,
  LayoutDashboard,
  Plus,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import type { ChangeEvent, FormEvent, MouseEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { ObjectiveType } from '@/hooks/objectives/use-meta-form'
import useMetaForm, { TYPE_OPTIONS } from '@/hooks/objectives/use-meta-form'
import { cn } from '@/lib/utils'
import type { CEFRLevel } from '@/types/uaiFlow'
import { CEFR_ORDER } from './objectives-presets'

const navLinkClass = cn(
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-transparent px-3',
  'text-muted-foreground text-xs font-semibold transition-all',
  'hover:text-foreground hover:border-purple-500/30 hover:bg-purple-500/10',
  'focus-visible:ring-ring outline-none focus-visible:ring-2'
)

const fieldClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 rounded-xl text-xs sm:text-sm'

export interface MetaFormProps {
  defaultLevel?: CEFRLevel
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
  userContextSlug?: string
}

export default function MetaForm({
  defaultLevel = 'A2',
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
  userContextSlug,
}: MetaFormProps) {
  const {
    current,
    filteredPresets,
    id,
    selectedLevel,
    setSelectedLevel,
    handleRefreshSuggestions,
    isLoadingSuggestions,
  } = useMetaForm({ defaultLevel, type, userContextSlug })

  function handleTypeChange(e: ChangeEvent<HTMLInputElement>) {
    setType(e.currentTarget.value as ObjectiveType)
  }

  function handleTitleChange(e: ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value)
  }

  function handleDescriptionChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setDescription(e.target.value)
  }

  function handleLevelClick(e: MouseEvent<HTMLButtonElement>) {
    const level = e.currentTarget.dataset.level as CEFRLevel | undefined
    if (level) {
      setSelectedLevel(level)
    }
  }

  function handlePresetClick(e: MouseEvent<HTMLButtonElement>) {
    const { presetId } = e.currentTarget.dataset
    const preset = filteredPresets.find((item) => item.id === presetId)
    if (preset) {
      setTitle(preset.title)
      setDescription(preset.description)
    }
  }

  const canSubmit =
    !isCreating && title.trim() !== '' && description.trim() !== ''

  const submitButton = (
    <Button
      className="h-10 w-full cursor-pointer gap-1.5 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition-all hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:text-sm"
      disabled={!canSubmit}
      nativeButton={false}
      type="submit"
    >
      <Plus aria-hidden="true" className="size-4 shrink-0" />
      <span>{isCreating ? 'Salvando...' : 'Adicionar'}</span>
    </Button>
  )

  return (
    <form
      className={cn('w-full space-y-3.5', embedded ? '' : '')}
      onSubmit={handleSubmit}
    >
      {embedded ? null : (
        <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight">
          Novo registro
        </h2>
      )}

      <div
        aria-label="Tipo de registro"
        className="flex items-center gap-2"
        role="radiogroup"
      >
        {TYPE_OPTIONS.map(({ value, label, icon: Icon, checked }) => (
          <label
            className={cn(
              'text-muted-foreground has-focus-visible:ring-ring flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-transparent text-xs font-semibold transition-all outline-none has-focus-visible:ring-2 sm:text-sm',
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

      {/* Presets por nível CEFR */}

      {embedded ? null : (
        <div className="border-border/70 bg-muted/25 space-y-4 rounded-2xl border p-3 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wide text-purple-700 uppercase dark:text-violet-300">
                <Sparkles aria-hidden="true" className="size-3 shrink-0" />
                <span>Sugestões CEFR</span>
              </span>

              {userContextSlug ? (
                <button
                  aria-label="Gerar novas sugestões com IA"
                  className="text-muted-foreground hover:text-foreground inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors hover:bg-purple-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={isLoadingSuggestions}
                  onClick={handleRefreshSuggestions}
                  type="button"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className={cn(
                      'size-3 shrink-0',
                      isLoadingSuggestions && 'animate-spin'
                    )}
                  />
                  <span>{isLoadingSuggestions ? 'Gerando...' : 'Outras'}</span>
                </button>
              ) : null}
            </div>

            <fieldset
              aria-label="Filtrar sugestões por nível CEFR"
              className="flex items-center gap-1"
            >
              {CEFR_ORDER.map((level) => {
                const isSelected = selectedLevel === level

                return (
                  <button
                    aria-pressed={isSelected}
                    className={cn(
                      'focus-visible:ring-ring cursor-pointer rounded-lg px-2 py-0.5 text-[11px] font-bold tabular-nums transition-all outline-none focus-visible:ring-2',
                      isSelected
                        ? 'bg-purple-600 text-white shadow-2xs dark:bg-violet-500'
                        : 'text-muted-foreground hover:text-foreground hover:bg-purple-500/10'
                    )}
                    data-level={level}
                    key={level}
                    onClick={handleLevelClick}
                    type="button"
                  >
                    {level}
                  </button>
                )
              })}
            </fieldset>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filteredPresets.map((preset) => {
              const isSelected =
                title.trim() === preset.title &&
                description.trim() === preset.description

              return (
                <button
                  aria-pressed={isSelected}
                  className={cn(
                    'focus-visible:ring-ring cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all outline-none focus-visible:ring-2',
                    isSelected
                      ? 'border-purple-600/60 bg-purple-500/15 text-purple-950 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/25 dark:text-violet-100'
                      : 'border-border/80 bg-card text-muted-foreground hover:text-foreground hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
                  )}
                  data-preset-id={preset.id}
                  key={preset.id}
                  onClick={handlePresetClick}
                  type="button"
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
        </div>
      )}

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
          className={cn(fieldClass, 'min-h-10 resize-none leading-relaxed')}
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
        <div className="border-border/70 flex flex-col-reverse gap-2.5 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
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
