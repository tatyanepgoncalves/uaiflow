import { AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function TokenNotFound() {
  return (
    <div className="border-destructive/30 bg-card space-y-6 rounded-3xl border p-8 text-center shadow-sm">
      <div className="bg-destructive/10 text-destructive mx-auto flex size-12 items-center justify-center rounded-2xl">
        <AlertCircle className="size-6" />
      </div>
      <div className="space-y-2">
        <h1 className="font-heading text-foreground text-xl font-bold">
          Link inválido ou incompleto
        </h1>
        <p className="text-muted-foreground text-sm">
          Não encontramos o token de recuperação na URL. Solicite um novo link
          para redefinir sua senha.
        </p>
      </div>
      <Button
        className="w-full rounded-full"
        render={<Link href="/esqueci-senha" />}
        variant="default"
      >
        Solicitar novo link
      </Button>
    </div>
  )
}
