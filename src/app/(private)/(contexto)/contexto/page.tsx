import type { Metadata } from 'next'
import ContextoContent from '@/components/private/contextos/contexto-content'

export const metadata: Metadata = {
  title: 'Contextos | UAIFlow',
  description: 'Cadastro de contextos no UAIFlow',
}

export default function Contexto() {
  return <ContextoContent />
}
