import { Brain } from 'lucide-react'

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-around rounded-md border border-[#8557ff]/30 bg-linear-135 from-[#6e44ff] to-[#8557ff] text-white shadow-[#8557ff]/45 shadow-xl duration-700 hover:from-[#551ee7] hover:to-[#6e44ff]">
        <Brain className="h-6 w-6 shrink-0" />
      </div>
      <span className="font-bold font-heading text-xl tracking-[-0.5px]">
        UAIFlow
      </span>
    </div>
  )
}
