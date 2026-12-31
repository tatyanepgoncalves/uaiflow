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
      aria-label={isPrev ? 'Expressão anterior' : 'Próximo expressão'}
      className="bg-card text-heading-primary hover:bg-surface-container hidden size-12 self-center rounded-full disabled:opacity-30 lg:flex"
      disabled={!target}
      nativeButton={false}
      onClick={handleClick}
      size="icon"
      title={isPrev ? 'Expressão anterior (←)' : 'Próximo expressãos (→)'}
      variant="ghost"
    >
      <Icon aria-hidden="true" className="size-6" />
    </Button>
  )
}
