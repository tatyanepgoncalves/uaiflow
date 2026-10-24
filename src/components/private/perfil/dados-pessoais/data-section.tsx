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
    <div>
      {isUpdate ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between max-[450px]:text-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#f1ebff] dark:bg-[#6E44FF]/15">
                <IdCard className="text-[#551ee7] dark:text-[#B892FF]" />
              </div>

              <div>
                <h2 className="font-semibold text-lg">
                  Atualização cadastrais do usuário
                </h2>

                <p className="text-xs">
                  Dados de identidade sincronizados com seu grafo cognitivo.
                </p>
              </div>
            </div>

            <div className="flex w-fit flex-col items-center gap-2 max-sm:justify-between sm:flex-row">
              <Button onClick={form.handleSubmit(onUpdate)} type="submit">
                <Save className="h-4 w-4 shrink-0" />

                <p className="text-sm tracking-[0.44px]">Salvar</p>
              </Button>
              <Button
                onClick={handleUpdate}
                type="button"
                variant="destructive"
              >
                <X className="h-4 w-4 shrink-0" />
                <p className="text-sm tracking-[0.44px]">Cancelar</p>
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
