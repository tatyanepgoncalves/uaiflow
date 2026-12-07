export default function ChunksLoading() {
  return (
    <div
      aria-busy="true"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="status"
    >
      <span className="sr-only">Carregando chunks...</span>
      {['a', 'b', 'c', 'd'].map((key) => (
        <div
          className="bg-surface-container-high h-56 animate-pulse rounded-2xl motion-reduce:animate-none"
          key={key}
        />
      ))}
    </div>
  )
}
