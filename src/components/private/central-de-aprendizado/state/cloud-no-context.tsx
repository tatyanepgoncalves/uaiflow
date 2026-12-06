import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CloudNoContext() {
  return (
    <section className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-4 p-4 text-center">
      <div className="max-w-md space-y-1.5">
        <h2 className="font-heading text-heading-primary text-xl font-bold">
          Nenhum contexto selecionado
        </h2>
        <p className="text-description-primary text-sm">
          Crie ou selecione um contexto de aprendizagem para receber seus chunks
          diários.
        </p>
      </div>
      <Button
        className="text-primary-foreground h-11 rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover)"
        render={<Link href="/contexto" />}
      >
        Criar contexto
      </Button>
    </section>
  )
}
