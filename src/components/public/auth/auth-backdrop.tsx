export default function AuthBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-32 left-1/2 size-80 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px] md:size-112 dark:bg-violet-600/25" />
      <div className="absolute -right-24 -bottom-24 size-64 rounded-full bg-purple-500/15 blur-[110px] md:size-96 dark:bg-purple-500/20" />
    </div>
  )
}
