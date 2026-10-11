import { Zap } from 'lucide-react'

export default function Subheader() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 rounded-full border border-primary/12 bg-muted px-3 py-1 text-primary shadow-md">
        {' '}
        <Zap className="h-3 w-3 shrink-0" /> <p>Neuroaprendizagem Ativa</p>
      </div>
      <div className="hidden items-center gap-1.5 rounded-full border border-chart-4/12 px-3 py-1 text-chart-4 shadow-md sm:flex">
        <div className="h-1.5 w-1.5 rounded-full bg-chart-4" />

        <span className="text-sm">Zero Fricção Cognitiva</span>
      </div>
    </div>
  )
}
