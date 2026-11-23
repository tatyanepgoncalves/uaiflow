'use client'

import { ArrowLeft, CheckCircle2, Clock3, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForgotPassword } from '@/hooks/public/use-forgot-password'

export default function EsqueciSenha() {
  const { emailSent, form, isPending, onSubmit, resetSentState } =
    useForgotPassword()

  return (
    <div className="flex h-[80vh] w-full flex-col items-center justify-center gap-3 p-4">
      <div className="w-full max-w-115">
        <Link
          className="flex items-center gap-2 text-xs text-zinc-600 hover:underline dark:text-zinc-400"
          href="/"
        >
          <ArrowLeft className="size-3" />
          Voltar para o login
        </Link>
      </div>

      <div className="w-full max-w-115 space-y-4">
        {emailSent ? (
          <div className="border-input bg-card space-y-4 rounded-2xl border p-6 text-center shadow-xs">
            <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg font-semibold text-[#1c192a] dark:text-white">
                Verifique sua caixa de entrada
              </h2>
              <p className="text-sm text-[#6b6684] dark:text-[#cbd5e1]">
                Enviamos as instruções de recuperação para{' '}
                <strong className="text-foreground font-medium">
                  {form.getValues('email')}
                </strong>
                . O link expira em 30 minutos.
              </p>
            </div>
            <Button
              className="w-full"
              onClick={resetSentState}
              type="button"
              variant="outline"
            >
              Tentar outro e-mail
            </Button>
          </div>
        ) : (
          <>
            <div>
              <h1 className="text-xl font-semibold text-[#1c192a] dark:text-white">
                Redefinir sua senha
              </h1>
              <p className="text-md text-[#6b6684] dark:text-[#cbd5e1]">
                Digite o e-mail cadastrado na sua conta. Vamos enviar um link
                seguro para você restabelecer o acesso e retomar sua rotina
                diária de fixação lexical sem perder seu ritmo neural.
              </p>
            </div>

            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <div className="space-y-1">
                  <Label className="pl-3" htmlFor="email">
                    E-mail
                  </Label>
                  <Input
                    disabled={isPending}
                    id="email"
                    placeholder="seu.email@exemplo.com"
                    type="email"
                    {...form.register('email')}
                  />
                  {form.formState.errors.email ? (
                    <p className="pl-3 text-xs text-red-500">
                      {form.formState.errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-start gap-2 text-[#6b6684] dark:text-[#948ea5]">
                  <Clock3 className="mt-0.5 size-3.5 shrink-0" />
                  <p className="text-[11px] leading-3.5 tracking-[0.44px]">
                    Enviaremos instruções imediatas e um token temporário com
                    validade de 30 minutos.
                  </p>
                </div>
              </div>

              <Button
                className="w-full bg-[#551EE7] py-4 font-semibold tracking-[0.14px] text-white hover:bg-[#5d36e8]"
                disabled={isPending}
                type="submit"
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    Enviando link...
                  </span>
                ) : (
                  'Enviar link de recuperação'
                )}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
