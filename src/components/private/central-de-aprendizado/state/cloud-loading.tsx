import { cn } from '@/lib/utils'

const SKELETONS = [
  { id: 'a', width: 'w-28' },
  { id: 'b', width: 'w-40' },
  { id: 'c', width: 'w-32' },
  { id: 'd', width: 'w-24' },
  { id: 'e', width: 'w-44' },
  { id: 'f', width: 'w-36' },
  { id: 'g', width: 'w-28' },
  { id: 'h', width: 'w-32' },
]

export default function CloudLoading() {
  return (
    <section
      aria-busy="true"
      className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-6 p-4"
      role="status"
    >
      <p className="text-description-primary text-sm">
        Carregando seus chunks de hoje...
      </p>

      {/* Reserva o formato da nuvem para evitar salto de layout */}
      <div
        aria-hidden="true"
        className="flex max-w-2xl flex-wrap justify-center gap-3"
      >
        {SKELETONS.map(({ id, width }) => (
          <span
            className={cn(
              'bg-surface-container-high h-10 animate-pulse rounded-full motion-reduce:animate-none',
              width
            )}
            key={id}
          />
        ))}
      </div>
    </section>
  )
}
