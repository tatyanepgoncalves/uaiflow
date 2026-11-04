import { Brain } from 'lucide-react'

export default function HeaderChunkCloud() {
  return (
    <header className='w-full flex items-center justify-center'>
      <div className='text-center flex items-center justify-center flex-col max-w-xl'>
        <div className="flex items-center gap-2 text-description">
          <Brain className="size-4 shrink-0" />
          <p className="text-sm capitalize">
            Neuroarquitetura de memória • Priming ativo
          </p>
        </div>

        <h2 className="font-extrabold text-3xl text-zinc-900 sm:text-4xl dark:text-zinc-100">
          Nuvem de Chunks do Dia
        </h2>
        <p className='text-muted-foreground text-xs sm:text-sm lg:text-md'>
          Selecione um bloco lexical para disparar a recuperação ativa (Active
          Recall) e consolidar sua memória de longo prazo antes da curva de
          esquecimento.
        </p>
      </div>
    </header>
  )
}
