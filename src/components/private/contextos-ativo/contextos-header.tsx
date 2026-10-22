import { PlusCircle } from 'lucide-react'
import Link from 'next/link'

export default function ContextosHeader() {
  return (
    <section className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="w-full space-y-1 md:max-w-160">
        <h2 className="font-bold text-[#1c1537] text-lg sm:text-xl lg:text-2xl dark:text-zinc-50">
          Contextos de Aprendizagem & Trilhas Ativas
        </h2>
        <p className="font-light text-[#554d6e] text-xs sm:text-sm md:text-md dark:text-zinc-300">
          Seus contextos isolam vocabulário, gatilhos de comunicação e dialetos,
          evitando sobrecarga cognitiva e acelerando a consolidação da curva
          sináptica do algoritmo SM-2.
        </p>
      </div>

      <Link
        className="flex w-fit items-center gap-1 rounded-full bg-[#6e44ff] px-6 py-3 text-white text-xs duration-300 hover:bg-primary-hover sm:text-sm"
        href="/contexto"
      >
        <PlusCircle className="h-4 w-4 shrink-0" />
        <p>Criar novo contexto</p>
      </Link>
    </section>
  )
}
