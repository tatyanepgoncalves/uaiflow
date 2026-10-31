export default function HighlightedSentence({
  sentence,
}: {
  sentence: string
}) {
  // Separa o texto pelas tags <mark> e </mark>
  const parts = sentence.split(/(<mark>.*?<\/mark>)/g)

  return (
    <p className="font-semibold text-[#1C192A] text-base leading-relaxed md:text-lg dark:text-zinc-100">
      {parts.map((part, index) => {
        if (part.startsWith('<mark>') && part.endsWith('</mark>')) {
          const content = part.replace(/<\/?mark>/g, '')
          return (
            <mark
              className="mx-0.5 rounded-full bg-[#E6DEFF] px-2 py-0.5 font-bold text-[#551EE7] dark:border dark:border-[#6E44FF]/20 dark:bg-[#3B2282] dark:text-white"
              key={index}
            >
              {content}
            </mark>
          )
        }
        return part
      })}
    </p>
  )
}
