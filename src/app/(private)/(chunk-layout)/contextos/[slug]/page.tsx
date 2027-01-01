import type { Metadata } from 'next'
import ContextDetailContent from '@/components/private/contexto-detail/context-detail-content'

export const metadata: Metadata = {
  title: 'Contextos | UAIFlow',
  description: 'Visualização dos detalhes do contexto selecionado',
}

export default function ContextosDetails() {
  return <ContextDetailContent />
}
