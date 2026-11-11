interface EmptyObjectivesProps {
  text: string
}

export default function EmptyObjectives({ text }: EmptyObjectivesProps) {
  return (
    <div className="p-8 py-12 text-center text-muted-foreground">{text}</div>
  )
}
