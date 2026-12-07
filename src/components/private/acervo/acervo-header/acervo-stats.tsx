interface AcervoStatsProps {
  totalChunks: number
  totalSentences: number
}

export default function AcervoStats({
  totalChunks,
  totalSentences,
}: AcervoStatsProps) {
  const items = [
    { label: 'Chunks ativos', value: totalChunks },
    { label: 'Frases criadas', value: totalSentences },
  ]

  return (
    <dl className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <div
          className="bg-card min-w-36 space-y-1 rounded-2xl px-5 py-4"
          key={item.label}
        >
          <dt className="text-description-primary text-xs">{item.label}</dt>
          <dd className="text-heading-primary text-2xl font-bold tabular-nums">
            {item.value.toLocaleString('pt-BR')}
          </dd>
        </div>
      ))}
    </dl>
  )
}
