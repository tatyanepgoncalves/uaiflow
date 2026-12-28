import type { Metadata } from 'next'
import MetasContent from '@/components/private/metas-desafios/metas-content'

export const metadata: Metadata = {
  title: 'Metas e dificuldades: UAIFlow',
  description:
    'Gerencie suas metas e dificuldades de acordo com o contexto de aprendizado no UAIFlow',
}

export default function MetasPage() {
  return <MetasContent />
}
