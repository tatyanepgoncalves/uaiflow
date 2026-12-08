'use client'

import { useParams } from 'next/navigation'
import Disclosure from '@/components/private/contextos/idioma/discloure'
import LoadingObjectives from '@/components/private/metas-desafios/estado/loading-objectives'
import NotUserContextSelected from '@/components/private/metas-desafios/estado/not-user-context-selected'
import ListaFilter from '@/components/private/metas-desafios/lista-filter'
import MetaForm from '@/components/private/metas-desafios/meta-form'
import MetaHeader from '@/components/private/metas-desafios/meta-header'
import useObjectives from '@/components/private/metas-desafios/use-objectives'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'

export default function MetasPage() {
  const { slug } = useParams<{ slug: string }>()

  const { isLoadingUserContext, userContext } = useUserContextDetails(slug)

  const userContextSlug = userContext?.slug ?? ''
  const objectives = useObjectives({ userContextSlug })

  if (isLoadingUserContext) {
    return (
      <main className="mx-auto w-full max-w-7xl p-4 sm:px-6 lg:px-8 lg:py-8">
        <LoadingObjectives />
      </main>
    )
  }

  if (!userContextSlug) {
    return <NotUserContextSelected />
  }

  return (
    <main className="mx-auto w-full max-w-7xl p-4 sm:px-6 lg:px-8 lg:py-8 2xl:max-w-full">
      <div className="flex flex-col items-center justify-center gap-8">
        <aside className="flex w-full max-w-xl flex-col gap-6">
          <MetaHeader selectedContext={userContext ?? null} />

          <MetaForm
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
          className="w-full max-w-2xl"
          title="Registros de metas e dificuldades"
        >
          <ListaFilter
            editingDescription={objectives.editingDescription}
            editingId={objectives.editingId}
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
            setFilterType={objectives.setFilterType}
          />
        </Disclosure>
      </div>
    </main>
  )
}
