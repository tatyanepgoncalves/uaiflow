'use client'

import { IdCard, Save, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useDataUser from '@/hooks/perfil/use-data-user'
import DataContent from './data-content'
import FormContent from './form-content'

export default function DataSection() {
  const { form, handleUpdate, isUpdate, onUpdate, userAuth, handleCancel } =
    useDataUser()

  return (
    <div className="w-full">
      {isUpdate ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
                <IdCard aria-hidden="true" className="size-5" />
              </div>

              <div className="min-w-0 space-y-0.5">
                <h2 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
                  Atualização cadastral do usuário
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Dados de identidade sincronizados com seu grafo cognitivo.
                </p>
              </div>
            </div>

            <div className="flex w-full items-center gap-2 sm:w-auto">
              <Button
                className="h-10 flex-1 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-4 font-semibold text-white hover:from-purple-700 hover:to-violet-700 sm:flex-initial"
                onClick={form.handleSubmit(onUpdate)}
                type="submit"
              >
                <Save aria-hidden="true" className="size-4 shrink-0" />
                <span>Salvar</span>
              </Button>
              <Button
                className="h-10 flex-1 gap-2 rounded-xl px-4 font-semibold sm:flex-initial"
                onClick={handleUpdate}
                type="button"
                variant="destructive"
              >
                <X aria-hidden="true" className="size-4 shrink-0" />
                <span>Cancelar</span>
              </Button>
            </div>
          </div>

          <FormContent
            errors={form.formState.errors}
            handleCancel={handleCancel}
            handleSubmit={form.handleSubmit(onUpdate)}
            register={form.register}
            user={userAuth || null}
          />
        </div>
      ) : (
        <DataContent handleFormActive={handleUpdate} user={userAuth ?? null} />
      )}
    </div>
  )
}
