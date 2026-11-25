interface ContextInterestProps {
  interest: string[]
}

export default function ContextInterest({ interest }: ContextInterestProps) {
  return (
    <div className="flex flex-col items-center justify-center">
      {interest.map((i) => (
        <span key={i}>{i}</span>
      ))}
    </div>
  )
}
