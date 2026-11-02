import { Briefcase, Lightbulb } from 'lucide-react'

interface ChunkMeaningProps {
  meaning: string
  usageContext: string | null
}

export default function ChunkMeaning({
  meaning,
  usageContext,
}: ChunkMeaningProps) {
  return (
    <div className="flex flex-col gap-2 rounded-md border bg-[#f7f1ff] p-4 dark:border-[#312852]/70 dark:bg-[#130f24]">
      <div className="flex items-center gap-2 text-[#551ee7] dark:text-[#9d72ff]">
        <Lightbulb className="size-4 shrink-0" />
        <p className="font-semibold text-xs tracking-[0.24px] sm:text-sm">
          Significado Essencial & Nuance Cognitiva
        </p>
      </div>
      <p className="text-[#1c192a] text-xs md:text-base dark:text-[#f5f0ff]">
        {meaning}
      </p>

      <div className="flex gap-2 rounded-[8px] border bg-white px-2 py-1 dark:border-[#362c5e]/60 dark:bg-[#1c1636]">
        <Briefcase className="size-5 shrink-0 text-[#8c3354] dark:text-[#e06b94]" />

        <p className="text-[#484456] text-xs md:text-base dark:text-[#b8aed6]">
          <strong className="text-[#1c192a] dark:text-[#f5f0ff]">
            Uso corporativo:{' '}
          </strong>{' '}
          {usageContext ||
            'Sem detalhes do chunk dentro do contexto profissional adicionado.'}
        </p>
      </div>
    </div>
  )
}
