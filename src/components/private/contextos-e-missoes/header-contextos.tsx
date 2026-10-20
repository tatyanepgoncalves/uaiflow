'use client'

import { Compass, Plus } from 'lucide-react'
import TabContext from '@/components/layout/private/dialogs/create-context/tab-context'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import useModalContext from '@/hooks/contexts/use-modal-context'

interface HeaderContextosProps {
  userId: string
}

export default function HeaderContextos({ userId }: HeaderContextosProps) {
  const { setIsModalOpen, isModalOpen } = useModalContext()

  return (
    <section className="flex w-full max-w-[1800px] items-center justify-between rounded-3xl border border-zinc-700/60 bg-linear-to-r from-zinc-900 via-indigo-950/40 to-zinc-950 p-6 shadow-2xl sm:p-8">
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-bold text-indigo-400 text-xs uppercase tracking-wider">
          <Compass className="h-3.5 w-3.5" />
          <span>Estúdio de Contextos Personalizados</span>
        </div>
        <h1 className="font-extrabold text-2xl text-white sm:text-3xl">
          Crie Seus Cenários Reais de Aplicação{' '}
        </h1>
        <p className="max-w-xl text-xs text-zinc-300 leading-relaxed sm:text-sm">
          Neurociência comprova que a retenção de blocos lexicais multiplica
          quando vinculada a uma persona, uma missão e um objetivo comunicativo
          autêntico.
        </p>
      </div>

      <Dialog>
        <DialogTrigger
          className="flex items-center space-x-2 font-bold text-xs text-zinc-950 shadow-emerald-500/20 shadow-lg"
          render={<Button type="button" variant="default" />}
        >
          <Plus className="h-4 w-4" /> <p>Criar novo contexto</p>
        </DialogTrigger>

        <DialogContent className="space-y-4 overflow-hidden sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-bold text-lg text-white">
              <Plus className="h-5 w-5 text-emerald-400" />
              Adicionar Novo Idioma / Contexto
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Configure um novo contexto de aprendizado para a sua conta.
            </DialogDescription>
          </DialogHeader>

          <TabContext />
        </DialogContent>
      </Dialog>
    </section>
  )
}
