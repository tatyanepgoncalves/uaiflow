import { IdCard, Pen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import type { User } from '@/types/user'

interface DataContentProps {
  handleFormActive: () => void
  user: User | null
}

export default function DataContent({
  handleFormActive,
  user,
}: DataContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-between min-[500px]:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#f1ebff] dark:bg-[#6E44FF]/15">
            <IdCard className="text-[#551ee7] dark:text-[#6E44FF]" />
          </div>

          <div>
            <h2 className="font-semibold text-lg">
              Informações Pessoais & Cadastro
            </h2>
            <p className="text-xs">
              Dados de identidade sincronizados com seu grafo cognitivo.
            </p>
          </div>
        </div>

        <Button
          className="max-[500px]:w-full"
          onClick={handleFormActive}
          type="button"
          variant="outline"
        >
          <Pen className="h-4 w-4 shrink-0" />
          <p className="text-sm tracking-[0.44px]">Atualizar</p>
        </Button>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* NOME */}
        <div className="space-y-0.5 px-3 py-2">
          <Label className="pl-0 text-xs text-zinc-500 uppercase tracking-[0.24px]">
            Nome
          </Label>

          <p className="font-medium text-zinc-800 dark:text-zinc-200">
            {user?.name}
          </p>
        </div>

        {/* EMAIL */}
        <div className="space-y-0.5 px-3 py-2">
          <Label className="pl-0 text-xs text-zinc-500 uppercase tracking-[0.24px]">
            Email
          </Label>

          <p className="font-medium text-zinc-800 dark:text-zinc-200">
            {user?.email}
          </p>
        </div>

        {/* Profissão */}
        <div className="space-y-0.5 px-3 py-2">
          <Label className="pl-0 text-xs text-zinc-500 uppercase tracking-[0.24px]">
            Profissão
          </Label>

          <p className="font-medium text-zinc-800 dark:text-zinc-200">
            {user?.professionArea}
          </p>
        </div>

        {/* IDIOMA NATIVO */}
        <div className="space-y-0.5 px-3 py-2">
          <Label className="pl-0 text-xs text-zinc-500 uppercase tracking-[0.24px]">
            Idioma nativo
          </Label>

          <p className="font-medium text-zinc-800 dark:text-zinc-200">
            {user?.nativeLanguage ?? ''}
          </p>
        </div>
      </section>
    </div>
  )
}
