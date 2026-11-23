import { Brain } from 'lucide-react'

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex size-10 items-center justify-around rounded-md border border-[#8557ff]/30 bg-linear-135 from-[#6e44ff] to-[#8557ff] text-white shadow-xl shadow-[#8557ff]/45 duration-700 hover:from-[#551ee7] hover:to-[#6e44ff]">
        <Brain className="size-6 shrink-0" />
      </div>
      <span className="font-heading hidden text-xl font-bold tracking-[-0.5px] md:block">
        UAIFlow
      </span>
    </div>
  )
}
