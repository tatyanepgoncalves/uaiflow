import { Brain } from 'lucide-react'

export default function HeaderChunkCloud() {
  return (
    <header className="flex w-full items-center justify-center">
      <div className="flex max-w-xl flex-col items-center justify-center text-center">
        <div className="flex items-center gap-2 text-description">
          <Brain className="size-4 shrink-0 max-sm:sr-only" />
          <p className="text-xs capitalize md:text-sm">
            Neuroarquitetura de memória • Priming ativo
          </p>
        </div>

        <h2 className="font-extrabold text-2xl text-zinc-900 sm:text-4xl md:text-3xl dark:text-zinc-100">
          Nuvem de Chunks do Dia
        </h2>
        <p className="text-muted-foreground text-xs sm:text-sm lg:text-md">
          Selecione um bloco lexical para disparar a recuperação ativa (
          <strong>Active Recall</strong>) e consolidar sua memória de longo
          prazo antes da curva de esquecimento.
        </p>
      </div>
    </header>
  )
}
