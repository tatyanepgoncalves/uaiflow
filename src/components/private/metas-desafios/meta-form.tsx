import { AlertCircle, Plus, Target } from 'lucide-react'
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
    <form className="w-full max-w-3xl space-y-4 p-4" onSubmit={handleSubmit}>
      <h2 className="font-bold font-heading text-heading-primary text-lg">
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
        className="min-w-28 border-input bg-surface-container-lowest p-4 text-sm focus-visible:ring-1 focus-visible:ring-ring"
        onChange={handleTitleChange}
        placeholder={
          type === 'GOAL' ? 'Título do objetivo...' : 'Título da dificuldade...'
        }
        required
        value={title}
      />

      <Textarea
        className="min-h-28 rounded-lg border-input bg-surface-container-lowest p-4 text-foreground text-sm focus-visible:ring-1 focus-visible:ring-ring"
        onChange={handleDescriptionChange}
        placeholder={
          type === 'GOAL'
            ? 'Ex: Quero dominar phrasal verbs para reuniões de negócios...'
            : 'Ex: Tenho dificuldade em diferenciar a preposição in/on em contextos temporais...'
        }
        required
        value={description}
      />

      <div className="flex h-30 w-full flex-col md:h-11 md:flex-row md:items-center md:justify-between">
        <Link
          className="rounded-xl text-center font-medium text-foreground transition-all duration-300 hover:text-primary max-md:w-full"
          href="/dashboard"
        >
          Dashboard
        </Link>

        <div className="flex flex-col items-center gap-4 md:h-full! md:flex-row">
          <Link
            className="rounded-xl text-center font-medium text-foreground transition-all duration-300 hover:text-primary max-md:w-full"
            href="/central-de-aprendizado"
          >
            Praticar
          </Link>

          <Button
            className="h-full! rounded-full bg-linear-to-r from-primary to-primary-hover p-2 px-6 text-primary-foreground shadow-md hover:opacity-90 max-sm:w-full"
            disabled={isCreating || !description.trim()}
            type="submit"
          >
            <Plus className="mr-2 size-4" />
            {isCreating ? 'Salvando...' : 'Adicionar Registro'}
          </Button>
        </div>
      </div>
    </form>
  )
}
