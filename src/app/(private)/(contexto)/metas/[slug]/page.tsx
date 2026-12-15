'use client'

import { useParams } from 'next/navigation'
import LoadingObjectives from '@/components/private/metas-desafios/estado/loading-objectives'
import NotUserContextSelected from '@/components/private/metas-desafios/estado/not-user-context-selected'
import ListaFilter from '@/components/private/metas-desafios/lista-filter'
import MetaForm from '@/components/private/metas-desafios/meta-form'
import MetaHeader from '@/components/private/metas-desafios/meta-header'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import useObjectives from '@/hooks/objectives/use-objectives'

export default function MetasPage() {
  const { slug } = useParams<{ slug: string }>()

  const { isLoadingUserContext, userContext } = useUserContextDetails(slug)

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
    return <NotUserContextSelected />
  }

  return (
    <main className="mx-auto w-full max-w-7xl overflow-x-clip px-4 py-4 sm:px-6 lg:px-8 lg:py-6 2xl:max-w-full">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <section
          aria-label="Registros de metas e dificuldades"
          className="border-border/80 bg-card/60 **:no-scrollbar order-2 flex min-w-0 flex-col rounded-3xl border p-4 sm:p-5 lg:order-1 lg:col-span-7 lg:h-[calc(100vh-8.5rem)] lg:overflow-hidden dark:border-zinc-800/80"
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
        </section>

        <aside className="order-1 flex min-w-0 flex-col gap-4 lg:sticky lg:top-6 lg:order-2 lg:col-span-5">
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
      </div>
    </main>
  )
}
