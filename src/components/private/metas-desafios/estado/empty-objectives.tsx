interface EmptyObjectivesProps {
  text: string
}

export default function EmptyObjectives({ text }: EmptyObjectivesProps) {
  return (
    <div className="text-muted-foreground p-8 py-12 text-center">{text}</div>
  )
}
