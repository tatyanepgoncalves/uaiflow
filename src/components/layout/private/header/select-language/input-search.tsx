import { Search } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { Input } from '@/components/ui/input'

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
    <div className="w-full pb-1">
      <div className="focus-within:border-ring focus-within:ring-ring/25 border-input bg-surface-container-low dark:bg-surface-container-lowest flex w-full min-w-0 items-center gap-2 rounded-xl border px-3 py-2 transition-[color,background-color,border-color,box-shadow] focus-within:ring-[3px]">
        <Search
          aria-hidden="true"
          className="text-muted-foreground size-4 shrink-0"
        />
        <Input
          aria-label="Buscar idioma"
          className="text-foreground placeholder:text-muted-foreground h-auto min-w-0 flex-1 border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 dark:bg-transparent"
          onChange={handleChange}
          placeholder="Buscar idioma..."
          type="search"
          value={searchTerm}
        />
      </div>
    </div>
  )
}
