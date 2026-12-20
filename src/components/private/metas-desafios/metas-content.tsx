'use client'

import { useParams } from 'next/navigation'
import ParamsError from '@/components/estado/params-error'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import useObjectives from '@/hooks/objectives/use-objectives'
import Disclosure from '../contextos/idioma/discloure'
import LoadingObjectives from './estado/loading-objectives'
import ListaFilter from './lista-filter'
import MetaForm from './meta-form'
import MetaHeader from './meta-header'

export default function MetasContent() {
  const { slug } = useParams<{ slug: string }>()

  const { isLoadingUserContext, userContext, refetchUserContext } =
    useUserContextDetails(slug)

  const userContextSlug = userContext?.slug ?? ''
  const objectives = useObjectives({ userContextSlug })

  if (isLoadingUserContext) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <LoadingObjectives />
      </main>
    )
  }

  if (!userContextSlug) {
    return (
      <ParamsError
        description="O contexto de estudo selecionado não foi encontrado."
        heading="Contexto de estudo não encontrado."
        onRetry={refetchUserContext}
      />
    )
  }

  return (
    <main className="mx-auto w-full max-w-150 space-y-2 overflow-x-clip py-4">
      <aside className="flex flex-col items-center justify-center space-y-4">
        <MetaHeader selectedContext={userContext ?? null} />

        <MetaForm
          defaultLevel={userContext?.currentLevel ?? 'A2'}
          description={objectives.description}
          handleSubmit={objectives.handleSubmit}
          isCreating={objectives.isCreating}
          setDescription={objectives.setDescription}
          setTitle={objectives.setTitle}
          setType={objectives.setType}
          title={objectives.title}
          type={objectives.type}
        />
      </aside>

      <Disclosure
        title="Metas e desafios"

        // className="border-border/80 bg-card/60 **:no-scrollbar order-2 flex min-w-0 flex-col rounded-3xl border p-4 sm:p-5 lg:order-1 lg:col-span-7 lg:h-[calc(100vh-8.5rem)] lg:overflow-hidden dark:border-zinc-800/80"
      >
        <ListaFilter
          editingDescription={objectives.editingDescription}
          editingId={objectives.editingId}
          editingTitle={objectives.editingTitle}
          filterType={objectives.filterType}
          handleDelete={objectives.handleDelete}
          handleSaveEdit={objectives.handleSaveEdit}
          handleStartEdit={objectives.handleStartEdit}
          handleToggleStatus={objectives.handleToggleStatus}
          isDeleting={objectives.isDeleting}
          isErrorObjectives={objectives.isErrorObjectives}
          isLoadingObjectives={objectives.isLoadingObjectives}
          isUpdating={objectives.isUpdating}
          objectives={objectives.objectives}
          onRetry={objectives.refetchObjectives}
          setEditingDescription={objectives.setEditingDescription}
          setEditingId={objectives.setEditingId}
          setEditingTitle={objectives.setEditingTitle}
          setFilterType={objectives.setFilterType}
        />
      </Disclosure>
    </main>
  )
}
