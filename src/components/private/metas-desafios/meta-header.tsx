import type { UserContext } from '@/types/user-context'

interface MetaHeaderProps {
  selectedContext: UserContext | null
}

export default function MetaHeader({ selectedContext }: MetaHeaderProps) {
  return (
    <header className="space-y-3">
      <span className="bg-success/10 text-success-foreground dark:text-success inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold">
        Contexto criado
      </span>

      <h1 className="font-heading text-heading-primary text-2xl font-bold tracking-tight sm:text-3xl">
        Metas e desafios
      </h1>

      <p className="text-description-primary text-sm leading-relaxed sm:text-base">
        Conte o que você quer alcançar e quais dificuldades encontra ao aprender
        no{' '}
        <strong className="text-heading-primary font-semibold">
          {selectedContext?.title || 'Contexto não especificado'}
        </strong>
        . Você pode adicionar várias agora ou voltar a esta etapa depois.
      </p>
    </header>
  )
}
