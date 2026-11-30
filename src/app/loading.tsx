import Image from 'next/image'
import ChatsIcon from '@/assets/icons/chats.svg'
import Stars from '@/assets/icons/stars.svg'
import Chip from '@/components/public/loading/chip'
import LoadingMessages from '@/components/public/loading/loading-messages'

export default function Loading() {
  return (
    <section className="from-secondary-950 to-primary-950 relative flex min-h-dvh w-full flex-col items-center overflow-hidden bg-linear-to-t p-4">
      {/* Glows de fundo: blur no próprio elemento, tamanho responsivo */}
      <div
        aria-hidden
        className="bg-tertiary-900/30 pointer-events-none absolute -top-24 -left-24 size-64 rounded-full blur-[100px] md:-top-32 md:-left-32 md:size-96 md:blur-[128px]"
      />
      <div
        aria-hidden
        className="bg-tertiary-700/30 pointer-events-none absolute -right-24 -bottom-24 size-64 rounded-full blur-[100px] md:-right-32 md:-bottom-32 md:size-96 md:blur-[128px]"
      />

      <main className="relative z-10 flex w-full flex-1 items-center justify-center">
        <div className="flex w-full max-w-xs flex-col items-center gap-4 md:max-w-md">
          {/* Logo */}
          <div className="flex size-20 items-center justify-center rounded-lg border border-white/20 bg-white/10 shadow-[0_0_35px_rgb(161_76_230/0.3)] backdrop-blur-2xl md:size-24">
            <div className="from-primary-800 to-secondary-800 relative flex size-16 items-center justify-center rounded-lg bg-linear-to-tr md:size-20">
              <Image
                alt="Chats"
                className="size-10 shrink-0 md:size-12"
                src={ChatsIcon}
              />
              <Image
                alt="Stars"
                className="absolute top-2 right-4 size-4 shrink-0 animate-[bounce_1.5s_infinite] md:top-2 md:right-4.5 md:size-5"
                src={Stars}
              />
            </div>
          </div>

          {/* Título */}
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-[-0.9px] text-neutral-50 md:text-3xl">
              UAIFlow
            </h1>
            <p className="text-sm text-balance text-neutral-400">
              Aprenda idiomas naturalmente com chunks diários
            </p>
          </div>

          {/* Barra de progresso indeterminada */}
          <div
            aria-label="Carregando"
            className="relative h-1 w-full overflow-hidden rounded-full bg-white/10"
            role="progressbar"
          >
            <div className="from-primary-400 to-tertiary-400 animate-shimmer absolute inset-y-0 left-0 w-2/5 rounded-full bg-linear-to-r" />
          </div>

          <LoadingMessages />
        </div>
      </main>

      {/* Rodapé */}
      <footer className="relative z-10 flex flex-wrap items-center justify-center gap-2 pb-2">
        <Chip>v1.0.0 • Powered by AI</Chip>
      </footer>
    </section>
  )
}
