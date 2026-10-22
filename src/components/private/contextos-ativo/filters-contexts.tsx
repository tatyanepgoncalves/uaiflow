import { Search, Tag } from 'lucide-react'
import { type ChangeEvent, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface FiltersContextsProps {
  isActive: boolean | null
  searchTerm: string
  setIsActive: (isActive: boolean | null) => void
  setSearchTerm: (searchTerm: string) => void
}

export default function FiltersContexts({
  isActive,
  searchTerm,
  setIsActive,
  setSearchTerm,
}: FiltersContextsProps) {
  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setSearchTerm(event.target.value),
    [setSearchTerm]
  )
  const handleActiveChange = useCallback(
    (value: string | null) => {
      if (value === 'all') {
        setIsActive(null)
      } else if (value === 'true') {
        setIsActive(true)
      } else if (value === 'false') {
        setIsActive(false)
      }
    },
    [setIsActive]
  )

  return (
    <div className="flex w-full items-center gap-4 rounded-md bg-white p-4 shadow-sm dark:bg-zinc-950">
      <div className="relative flex w-full items-center">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="w-full rounded-md border border-input bg-background pr-3 pl-10 transition-colors hover:bg-accent/50"
          onChange={handleSearchChange}
          placeholder="Digite o nome do idioma"
          type="text"
          value={searchTerm}
        />
      </div>
      <div className="relative flex w-full items-center">
        <Tag className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 shrink-0 -translate-y-1/2 text-muted-foreground " />
        <Select
          onValueChange={handleActiveChange}
          value={isActive === null ? 'all' : String(isActive)}
        >
          <SelectTrigger className="w-full max-w-100 rounded-md border border-input bg-background pr-3 pl-10 transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>

          <SelectContent className="rounded-md border border-input bg-popover p-1 shadow-md">
            <SelectItem
              className="rounded-sm focus:bg-accent focus:text-accent-foreground"
              value="all"
            >
              Todos
            </SelectItem>
            <SelectItem
              className="rounded-sm focus:bg-accent focus:text-accent-foreground"
              value="true"
            >
              Ativos
            </SelectItem>
            <SelectItem
              className="rounded-sm focus:bg-accent focus:text-accent-foreground"
              value="false"
            >
              Inativos
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
