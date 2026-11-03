export default function CloudEmpty() {
  return (
    <section className="flex h-screen max-h-[70vh] items-center justify-center p-4 md:min-h-[60vh] lg:max-h-[82vh]">
      <div className="text-center">
        <p className="font-semibold text-lg text-zinc-700 dark:text-zinc-300">
          Nenhum chunk disponível para prática hoje.
        </p>
        <p className="text-sm text-zinc-500">
          Crie novos chunks ou aguarde o ciclo de revisão do seu algoritmo SRS.
        </p>
      </div>
    </section>
  )
}
