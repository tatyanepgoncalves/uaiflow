import { Search } from 'lucide-react'
import type { ChangeEvent } from 'react'

interface InputSearchProps {
  searchTerm: string
  setSearchTerm: (searchTerm: string) => void
}

export default function InputSearch({
  setSearchTerm,
  searchTerm,
}: InputSearchProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  return (
    <div className="pb-1">
      <div className="focus-within:border-ring focus-within:ring-ring/25 border-input bg-surface-container-low dark:bg-surface-container-lowest flex items-center rounded-xl border px-3 py-2 transition-[color,background-color,border-color,box-shadow] focus-within:ring-[3px]">
        <Search
          aria-hidden="true"
          className="text-muted-foreground mr-2 size-4 shrink-0"
        />
        <input
          aria-label="Buscar idioma"
          className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-xs outline-none"
          onChange={handleChange}
          placeholder="Buscar idioma..."
          value={searchTerm}
        />
      </div>
    </div>
  )
}
