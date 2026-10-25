// password-section.tsx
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
    <section>
      {/* Cabeçalho do Card */}
      <div className="flex flex-col justify-between gap-4 border-zinc-100 border-b pb-5 sm:flex-row sm:items-center dark:border-white/5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#10B981]/15 text-[#10B981]">
            <ShieldCheck className="h-6 w-6 shrink-0" />
          </div>

          <div>
            <h2 className="font-bold font-serif text-heading-primary text-lg tracking-tight sm:text-xl">
              Segurança & Autenticação
            </h2>
            <p className="text-description-primary text-xs sm:text-sm">
              Proteção com criptografia de ponta a ponta e MFA.
            </p>
          </div>
        </div>

        {isUpdate ? (
          <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="font-semibold text-emerald-600 text-xs dark:text-emerald-400">
              2FA Ativo (Google Authenticator)
            </span>
          </div>
        ) : (
          <Button
            className="h-10 rounded-full bg-[#7A52FF]/15 px-5 font-semibold text-[#7A52FF] text-xs hover:bg-[#7A52FF]/25 dark:bg-[#7A52FF]/20 dark:text-[#B892FF] dark:hover:bg-[#7A52FF]/30"
            disabled={isLoadingUserAuth || isErrorUserAuth || !userAuth?.id}
            onClick={handleStartUpdate}
            type="button"
          >
            Atualizar Senha
          </Button>
        )}
      </div>

      {/* Renderização Condicional (Visualização vs Edição) */}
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
        <p className="pt-3 text-description-primary text-sm" role="status">
          {isLoadingUserAuth
            ? 'Verificando se a atualização da senha está disponível...'
            : 'A atualização da senha não está disponível no momento. Tente novamente mais tarde.'}
        </p>
      ) : null}
    </section>
  )
}
