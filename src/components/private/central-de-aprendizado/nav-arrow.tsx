'use client'

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback } from "react"

interface NavArrowProps {
  direction: 'prev' | 'next'
  onNavigate: (slug: string | null) => void
  target: string | null
}

export default function NavArrow({ direction, onNavigate, target }: NavArrowProps) {
  const handleClick = useCallback(
    () => onNavigate(target),
    [onNavigate, target]
  )
  const isPrev = direction === 'prev'
  const Icon = isPrev ? ChevronLeft : ChevronRight

  return (
    <Button
      aria-label={isPrev ? 'Chunk anterior' : 'Próximo chunk'}
      className="hidden size-12 self-center rounded-full border border-border bg-card text-heading-primary shadow-sm transition-colors hover:border-primary hover:bg-card dark:border-input disabled:opacity-30 lg:flex"
      disabled={!target}
      onClick={handleClick}
      size="icon"
      title={isPrev ? 'Chunk anterior (←)' : 'Próximo chunk (→)'}
      variant="outline"
    >
      <Icon className="size-6" />
    </Button>
  )
}