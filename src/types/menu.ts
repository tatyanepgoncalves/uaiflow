import { BellRing, SlidersHorizontal, User } from 'lucide-react'

export const menuLink = [
  {
    href: '/dashboard',
    name: 'Dashboard',
  },
  { href: '/pratica-ativa', name: 'Prática Ativa' },
  { href: '/meu-acervo', name: 'Acervo' },
  { href: '/estatisticas', name: 'Estatísticas' },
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
