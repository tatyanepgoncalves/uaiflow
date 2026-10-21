import { BellRing, SlidersHorizontal, User } from 'lucide-react'

export const menuLink = [
  {
    href: '/dashboard',
    name: 'Dashboard',
  },
  { href: '/pratica-ativa', name: 'Prática Ativa' },
  { href: '/meu-acervo', name: 'Meu Acervo' },
  { href: '/estatisticas', name: 'Estatísticas SRS' },
  { href: '/contextos', name: 'Contextos' },
]

export const dropdownMenuLink = [
  {
    href: '/meu-perfil',
    icon: User,
    name: 'Meu perfil',
  },
  { href: '/preferencias', icon: SlidersHorizontal, name: 'Preferências SRS' },
  { href: '/notificacoes', icon: BellRing, name: 'Notificações' },
]
