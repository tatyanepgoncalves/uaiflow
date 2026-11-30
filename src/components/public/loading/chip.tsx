interface ChipProps {
  children: React.ReactNode
  className?: string
}

export default function Chip({ children, className = '' }: ChipProps) {
  return (
    <div
      className={`bg-tertiary-400/14 border-tertiary-800 flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] text-neutral-200 md:px-4 md:py-2 md:text-xs ${className}`}
    >
      <span className="bg-tertiary-500 size-1.5 rounded-full" />
      {children}
    </div>
  )
}
