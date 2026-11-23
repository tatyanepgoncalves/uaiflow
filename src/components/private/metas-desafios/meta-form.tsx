import {
  AlertCircle,
  BookOpen,
  LayoutDashboard,
  Plus,
  Target,
} from 'lucide-react'
import Link from 'next/link'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface MetaFormProps {
  description: string
  handleSubmit: (e: React.FormEvent) => void
  isCreating: boolean
  setDescription: (description: string) => void
  setTitle: (title: string) => void
  setType: (type: 'GOAL' | 'DIFFICULTY') => void
  title: string
  type: 'GOAL' | 'DIFFICULTY'
}

// Link de navegação secundária: discreto, mas com área de toque de 44px,
// hover com fundo suave e foco visível para teclado.
const navLinkClass = cn(
  'inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-4',
  'text-muted-foreground text-sm font-medium',
  'hover:bg-surface-container hover:text-foreground transition-colors duration-200',
  'focus-visible:ring-ring outline-none focus-visible:ring-2',
  'sm:flex-none'
)

export default function MetaForm({
  description,
  title,
  type,
  handleSubmit,
  setType,
  setDescription,
  isCreating,
  setTitle,
}: MetaFormProps) {
  const handleSelectGoal = useCallback(() => setType('GOAL'), [setType])
  const handleSelectDifficulty = useCallback(
    () => setType('DIFFICULTY'),
    [setType]
  )
  const handleDescriptionChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) =>
      setDescription(e.target.value),
    [setDescription]
  )
  const handleTitleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value),
    [setTitle]
  )

  return (
    <form className="w-full space-y-4 p-4 xl:max-w-3xl" onSubmit={handleSubmit}>
      <h2 className="font-heading text-heading-primary text-lg font-bold">
        Adicionar Novo Registro
      </h2>

      <div className="grid grid-cols-2 gap-3">
        <Button
          className={cn(
            'h-11 rounded-2xl font-semibold',
            type === 'GOAL'
              ? 'bg-primary text-primary-foreground'
              : 'border-0 bg-transparent text-zinc-400 dark:text-zinc-600'
          )}
          onClick={handleSelectGoal}
          type="button"
          variant={type === 'GOAL' ? 'default' : 'outline'}
        >
          <Target className="mr-2 size-4" /> Objetivos
        </Button>
        <Button
          className={cn(
            'h-11 rounded-2xl font-semibold',
            type === 'DIFFICULTY'
              ? ''
              : 'border-0 bg-transparent text-zinc-400 dark:text-zinc-600'
          )}
          onClick={handleSelectDifficulty}
          type="button"
          variant={type === 'DIFFICULTY' ? 'destructive' : 'outline'}
        >
          <AlertCircle className="mr-2 size-4" /> Dificuldade
        </Button>
      </div>

      <Input
        className="border-input bg-surface-container-lowest focus-visible:ring-ring min-w-28 p-4 text-sm focus-visible:ring-1"
        onChange={handleTitleChange}
        placeholder={
          type === 'GOAL' ? 'Título do objetivo...' : 'Título da dificuldade...'
        }
        required
        value={title}
      />

      <Textarea
        className="border-input bg-surface-container-lowest text-foreground focus-visible:ring-ring min-h-28 rounded-lg p-4 text-sm focus-visible:ring-1"
        onChange={handleDescriptionChange}
        placeholder={
          type === 'GOAL'
            ? 'Ex: Quero dominar phrasal verbs para reuniões de negócios...'
            : 'Ex: Tenho dificuldade em diferenciar a preposição in/on em contextos temporais...'
        }
        required
        value={description}
      />

      {/*
        Mobile: ação principal em cima (col-reverse), links lado a lado embaixo.
        ≥ sm: links à esquerda, ação principal à direita, mesma linha.
      */}
      <div className="border-border/60 flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Atalhos" className="flex items-center gap-1">
          <Link className={navLinkClass} href="/dashboard">
            <LayoutDashboard aria-hidden className="size-4" />
            Dashboard
          </Link>
          <Link className={navLinkClass} href="/central-de-aprendizado">
            <BookOpen aria-hidden className="size-4" />
            Praticar
          </Link>
        </nav>

        <Button
          className="from-primary to-primary-hover text-primary-foreground h-11 w-full rounded-full bg-linear-to-r px-6 shadow-md transition-all hover:opacity-90 hover:shadow-lg disabled:opacity-50 disabled:shadow-none sm:w-auto"
          disabled={isCreating || !title.trim() || !description.trim()}
          type="submit"
        >
          <Plus className="mr-2 size-4" />
          {isCreating ? 'Salvando...' : 'Adicionar registro'}
        </Button>
      </div>
    </form>
  )
}
