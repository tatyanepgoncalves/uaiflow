'use client'

import { IdCard } from 'lucide-react'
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
          </div>

          <FormContent
            errors={form.formState.errors}
            handleCancel={handleCancel}
            handleSubmit={form.handleSubmit(onUpdate)}
            register={form.register}
          />

          <div className="flex w-full flex-col items-center justify-end gap-2 sm:flex-row">
            <Button
              className="flex w-full gap-2 sm:w-auto sm:px-4"
              nativeButton={true}
              onClick={handleUpdate}
              size="icon"
              type="button"
              variant="ghost"
            >
              <span>Cancelar</span>
            </Button>

            <Button
              className="w-full gap-2 bg-linear-to-r from-purple-600 to-violet-600 text-white hover:from-purple-700 hover:to-violet-700 sm:flex sm:w-auto sm:flex-initial sm:px-4"
              onClick={form.handleSubmit(onUpdate)}
              type="submit"
            >
              <span>Salvar</span>
            </Button>
          </div>
        </div>
      ) : (
        <DataContent handleFormActive={handleUpdate} user={userAuth ?? null} />
      )}
    </div>
  )
}
