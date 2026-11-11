import { Search } from 'lucide-react'

interface InputSearchProps {
  searchTerm: string
  setSearchTerm: (searchTerm: string) => void
}

export default function InputSearch({
  setSearchTerm,
  searchTerm,
}: InputSearchProps) {
  return (
    <div className="pb-2">
      <div className="flex items-center rounded-xl border border-zinc-300 bg-zinc-100 px-3 py-2 transition-all dark:border-zinc-800 dark:bg-zinc-950/80">
        <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
        <input
          className="w-full bg-transparent text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-white dark:placeholder-zinc-500"
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar idioma..."
          value={searchTerm}
        />
      </div>
    </div>
  )
}
