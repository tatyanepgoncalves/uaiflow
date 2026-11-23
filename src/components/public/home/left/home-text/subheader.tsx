import { Zap } from 'lucide-react'

export default function Subheader() {
  return (
    <div className="flex items-center gap-2">
      <div className="border-primary/12 bg-muted text-primary flex items-center gap-1.5 rounded-full border px-3 py-1 shadow-md">
        {' '}
        <Zap className="h-3 w-3 shrink-0" /> <p>Neuroaprendizagem Ativa</p>
      </div>
      <div className="border-chart-4/12 text-chart-4 hidden items-center gap-1.5 rounded-full border px-3 py-1 shadow-md sm:flex">
        <div className="bg-chart-4 h-1.5 w-1.5 rounded-full" />

        <span className="text-sm">Zero Fricção Cognitiva</span>
      </div>
    </div>
  )
}
