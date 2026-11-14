import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function TokenNotFound() {
  return (
    <div className="space-y-6 rounded-3xl border border-destructive/30 bg-card p-8 text-center shadow-sm">
      <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertCircle className="size-6" />
      </div>
      <div className="space-y-2">
        <h1 className="font-bold font-heading text-xl text-foreground">
          Link inválido ou incompleto
        </h1>
        <p className="text-muted-foreground text-sm">
          Não encontramos o token de recuperação na URL. Solicite um novo link
          para redefinir sua senha.
        </p>
      </div>
      <Button
        className="w-full rounded-full"
        render={<Link href="/forgot-password" />}
        variant="default"
      >
        Solicitar novo link
      </Button>
    </div>
  )
}
