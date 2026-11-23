'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'

interface NavArrowProps {
  direction: 'prev' | 'next'
  onNavigate: (slug: string | null) => void
  target: string | null
}

export default function NavArrow({
  direction,
  onNavigate,
  target,
}: NavArrowProps) {
  const handleClick = useCallback(
    () => onNavigate(target),
    [onNavigate, target]
  )
  const isPrev = direction === 'prev'
  const Icon = isPrev ? ChevronLeft : ChevronRight

  return (
    <Button
      aria-label={isPrev ? 'Chunk anterior' : 'Próximo chunk'}
      className="border-border bg-card text-heading-primary hover:border-primary hover:bg-card dark:border-input hidden size-12 self-center rounded-full border shadow-sm transition-colors disabled:opacity-30 lg:flex"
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
