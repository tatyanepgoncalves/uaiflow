// loading-objectives.tsx
const COLUMNS = ['a', 'b']
const ROWS = ['a', 'b', 'c']

export default function LoadingObjectives() {
  return (
    <div
      aria-busy="true"
      className="grid grid-cols-1 gap-8 md:grid-cols-2"
      role="status"
    >
      <span className="sr-only">Carregando registros...</span>
      {COLUMNS.map((column) => (
        <div className="space-y-3" key={column}>
          {ROWS.map((row) => (
            <div
              className="bg-surface-container-high h-24 animate-pulse rounded-xl"
              key={row}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
