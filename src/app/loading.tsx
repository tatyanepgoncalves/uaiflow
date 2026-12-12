import { Sparkles } from 'lucide-react'

const FLOATING_CHUNKS = [
  {
    text: '[Can I take] a look?',
    position: 'top-[18%] left-[12%] -rotate-6 hidden md:flex',
    delay: '0s',
  },
  {
    text: '[Are you checking in] today?',
    position: 'top-[22%] right-[14%] rotate-3 hidden md:flex',
    delay: '0.6s',
  },
  {
    text: '[Make up your mind]',
    position: 'bottom-[20%] left-[16%] rotate-3 hidden md:flex',
    delay: '1.2s',
  },
  {
    text: '[Figure it out] together',
    position: 'bottom-[18%] right-[13%] -rotate-3 hidden md:flex',
    delay: '0.9s',
  },
] as const

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-zinc-50 px-4 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Gradiente principal em camadas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-5%,rgba(124,58,237,0.22),transparent_70%),radial-gradient(ellipse_60%_50%_at_15%_85%,rgba(168,85,247,0.16),transparent_65%),radial-gradient(ellipse_55%_45%_at_90%_75%,rgba(139,92,246,0.16),transparent_65%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-5%,rgba(124,58,237,0.28),transparent_70%),radial-gradient(ellipse_60%_50%_at_15%_85%,rgba(168,85,247,0.2),transparent_65%),radial-gradient(ellipse_55%_45%_at_90%_75%,rgba(139,92,246,0.18),transparent_65%)]"
      />

      {/* Textura de grid sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.08)_1px,transparent_1px)] mask-[radial-gradient(ellipse_65%_65%_at_50%_50%,#000_40%,transparent_100%)] bg-size-[32px_32px] dark:bg-[linear-gradient(to_right,rgba(161,161,170,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(161,161,170,0.06)_1px,transparent_1px)]"
      />

      {/* Pílulas contextuais flutuantes */}
      {FLOATING_CHUNKS.map((item) => (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute items-center gap-1.5 rounded-full border border-purple-500/20 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-md dark:border-purple-400/20 dark:bg-zinc-900/60 dark:text-zinc-300 ${item.position}`}
          key={item.text}
          style={{ animationDelay: item.delay }}
        >
          <span className="size-1.5 rounded-full bg-violet-500" />
          <span>{item.text}</span>
        </div>
      ))}

      {/* Cartão central com borda luminosa */}
      <div className="relative z-10 w-full max-w-sm rounded-3xl bg-linear-to-b from-violet-500/35 via-purple-500/15 to-zinc-300/40 p-px shadow-xl shadow-violet-950/10 dark:from-violet-500/40 dark:via-purple-500/15 dark:to-zinc-800/60 dark:shadow-violet-950/30">
        <div className="flex flex-col items-center gap-5 rounded-[calc(1.5rem-1px)] bg-white/85 px-8 py-9 text-center backdrop-blur-xl dark:bg-zinc-950/85">
          {/* Anel orbital duplo */}
          <div className="relative flex size-16 items-center justify-center">
            <span className="animation-duration-[2.2s] absolute inset-0 animate-ping rounded-full bg-purple-500/15" />
            <span className="animation-duration-[1.4s] absolute inset-1 animate-spin rounded-full border-2 border-transparent border-t-violet-500 border-r-purple-500" />
            <span className="shimmer-reverse animation-duration-[2s] absolute inset-3 animate-spin rounded-full border-2 border-transparent border-b-purple-400 border-l-violet-400" />
            <div className="flex size-8 items-center justify-center rounded-full bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-sm shadow-violet-600/40">
              <Sparkles aria-hidden="true" className="size-4" />
            </div>
          </div>

          {/* Texto e barra de progresso indeterminada */}
          <div className="space-y-1.5">
            <span className="inline-block rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:text-purple-300">
              UAIFlow
            </span>
            <h1 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Preparando seus chunks
            </h1>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              Organizando contextos, exemplos e revisão inteligente...
            </p>
          </div>

          <div className="h-1.5 w-44 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-linear-to-r from-purple-600 via-violet-500 to-purple-400" />
          </div>
        </div>
      </div>
    </main>
  )
}
