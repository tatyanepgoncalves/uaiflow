'use client'

import { ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import usePasswordUser from '@/hooks/perfil/use-password-user'
import FormContent from './form-content'

export default function PasswordSection() {
  const {
    handleCancel,
    handleStartUpdate,
    isUpdate,
    isErrorUserAuth,
    isLoadingUserAuth,
    newPassword,
    onUpdate,
    passedCriteriaCount,
    toggleShowConfirm,
    toggleShowNew,
    showConfirm,
    showNew,
    userAuth,
    form,
  } = usePasswordUser()

  return (
    <section className="w-full space-y-5">
      <div className="border-border/80 flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <ShieldCheck aria-hidden="true" className="size-5" />
          </div>

          <div className="min-w-0 space-y-0.5">
            <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
              Segurança & Autenticação
            </h2>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Proteção de credenciais e controle de acesso da sua conta.
            </p>
          </div>
        </div>

        {isUpdate ? (
          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 dark:border-violet-400/30 dark:bg-violet-500/15">
            <span
              aria-hidden="true"
              className="size-2 animate-pulse rounded-full bg-purple-600 dark:bg-violet-400"
            />
            <span className="text-xs font-semibold text-purple-800 dark:text-violet-200">
              Editando senha
            </span>
          </div>
        ) : (
          <Button
            className="h-10 w-full shrink-0 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 text-xs font-semibold text-white shadow-xs transition hover:from-purple-700 hover:to-violet-700 sm:w-auto sm:text-sm"
            disabled={isLoadingUserAuth || isErrorUserAuth || !userAuth?.id}
            nativeButton={false}
            onClick={handleStartUpdate}
            type="button"
          >
            Atualizar Senha
          </Button>
        )}
      </div>

      {isUpdate ? (
        <FormContent
          errors={form.formState.errors}
          handleCancel={handleCancel}
          handleSubmit={form.handleSubmit(onUpdate)}
          isSubmitting={form.formState.isSubmitting}
          newPassword={newPassword}
          passedCriteriaCount={passedCriteriaCount}
          register={form.register}
          showConfirm={showConfirm}
          showNew={showNew}
          toggleShowConfirm={toggleShowConfirm}
          toggleShowNew={toggleShowNew}
        />
      ) : null}

      {!isUpdate && (isLoadingUserAuth || isErrorUserAuth || !userAuth?.id) ? (
        <p
          className="text-muted-foreground border-border/70 bg-muted/40 rounded-2xl border px-4 py-3 text-xs sm:text-sm"
          role="status"
        >
          {isLoadingUserAuth
            ? 'Verificando se a atualização da senha está disponível...'
            : 'A atualização da senha não está disponível no momento. Tente novamente mais tarde.'}
        </p>
      ) : null}
    </section>
  )
}
