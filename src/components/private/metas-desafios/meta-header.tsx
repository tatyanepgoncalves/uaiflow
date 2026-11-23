import type { UserContext } from '@/types/user-context'

interface MetaHeaderProps {
  selectedContext: UserContext | null
}

export default function MetaHeader({ selectedContext }: MetaHeaderProps) {
  return (
    <header className="w-full space-y-3 text-center">
      <span className="inline-flex items-center rounded-full border border-[#b892ff]/25 bg-[#f7f1ff] px-3 py-1 text-xs font-semibold text-[#552f97] dark:bg-[#1f173d] dark:text-[#c7b5ff]">
        Contexto criado
      </span>
      <h1 className="font-heading text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
        Metas e desafios
      </h1>
      <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
        Conte o que você quer alcançar e quais dificuldades encontra ao aprender
        no{' '}
        <strong className="text-heading-primary">
          {selectedContext?.title || 'Contexto não especificado'}
        </strong>
        . Você pode adicionar várias opções agora ou voltar a esta etapa depois.
      </p>
    </header>
  )
}
