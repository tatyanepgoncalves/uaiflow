export default function AcervoLoading() {
  return (
    <section
      aria-busy="true"
      className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-4"
      role="status"
    >
      <span className="sr-only">Carregando seu acervo de aprendizagem...</span>
      <div
        aria-hidden="true"
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {['a', 'b', 'c', 'd'].map((key) => (
          <div
            className="bg-surface-container-high h-56 animate-pulse rounded-2xl motion-reduce:animate-none"
            key={key}
          />
        ))}
      </div>
    </section>
  )
}
