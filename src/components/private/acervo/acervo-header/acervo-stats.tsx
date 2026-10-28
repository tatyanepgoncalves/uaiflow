import { Shapes } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface AcervoStatsProps {
  totalChunks: number
  totalSentences: number
}

export default function AcervoStats({
  totalChunks,
  totalSentences,
}: AcervoStatsProps) {
  const values = [
    { label: 'Chunks Ativos', value: totalChunks },
    { label: 'Frases Ativas', value: totalSentences },
  ]
  return (
    <div className="flex w-full items-center gap-3 md:w-fit">
      {values.map((item) => (
        <Card
          className="w-full md:w-50 dark:border-[#B892FF]/12"
          key={item.label}
        >
          <CardHeader className="flex items-center justify-between">
            <CardDescription className="text-[#6b6684] text-[11px] tracking-[0.44px] dark:text-[#8e83b3]">
              {item.label}
            </CardDescription>

            <Shapes className="h-4 w-4 shrink-0 text-[#551EE7]" />
          </CardHeader>

          <CardContent>
            <CardTitle className="font-bold text-xl">{item.value}</CardTitle>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
