import { AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function TokenNotFound() {
  return (
    <div className="space-y-6 rounded-2xl border border-red-500/25 bg-white/85 p-8 text-center shadow-xl shadow-violet-950/10 backdrop-blur-xl dark:border-red-500/30 dark:bg-zinc-950/85 dark:shadow-black/40">
      <div className="mx-auto flex size-13 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400">
        <AlertCircle aria-hidden="true" className="size-6" />
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:text-purple-300">
          Recuperação de acesso
        </span>
        <h1 className="font-heading text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Link inválido ou incompleto
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Não encontramos o token de recuperação na URL. Solicite um novo link
          para redefinir sua senha.
        </p>
      </div>

      <Button
        className="h-10 w-full cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-violet-600 font-semibold text-white shadow-md shadow-violet-600/20 transition-all duration-200 hover:from-purple-500 hover:to-violet-500 hover:shadow-lg hover:shadow-violet-600/30"
        nativeButton={false}
        render={<Link href="/esqueci-senha" />}
      >
        Solicitar novo link
      </Button>
    </div>
  )
}
