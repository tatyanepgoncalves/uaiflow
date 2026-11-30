'use client'

import { useEffect, useState } from 'react'

const MESSAGES = [
  'Preparando seus chunks diários...',
  'Organizando a repetição espaçada...',
  'Tudo pronto para o flow!',
]

export default function LoadingMessages() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % MESSAGES.length),
      2500
    )
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2">
      <span
        aria-hidden
        className="border-tertiary-400 size-3 animate-spin rounded-full border-2 border-t-transparent"
      />
      <p
        aria-live="polite"
        className="text-xs tracking-[0.3px] text-neutral-300"
        key={index}
      >
        {MESSAGES[index]}
      </p>
    </div>
  )
}
