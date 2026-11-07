import {
  BellRing,
  RotateCwClock,
  SlidersHorizontal,
  TriangleAlert,
  User,
} from 'lucide-react'

export const menuLink = [
  {
    href: '/dashboard',
    name: 'Início',
  },
  { href: '/central-de-aprendizado', name: 'Central de Aprendizado' },
  // { href: '/gerar-chunks', name: 'Gerar Chunks' },
  { href: '/pratica-ativa', name: 'Prática Ativa' },
  { href: '/acervo', name: 'Acervo' },
  // { href: '/estatisticas', name: 'Estatísticas' },
  { href: '/contextos', name: 'Contextos' },
]

export const dropdownMenuLink = [
  {
    href: '/perfil',
    icon: User,
    name: 'Perfil',
  },
  { href: '/preferencias', icon: SlidersHorizontal, name: 'Preferências SRS' },
  { href: '/notificacoes', icon: BellRing, name: 'Notificações' },
]

export const tabsOptionsPerfil = [
  { icon: User, title: 'Dados Pessoais & Conta' },
  { icon: RotateCwClock, title: 'Segurança & Senha' },
  {
    className: 'text-[#BA1A1A] dark:text-[#EF7A85]',
    icon: TriangleAlert,
    title: 'Zona de Perigo',
  },
]
