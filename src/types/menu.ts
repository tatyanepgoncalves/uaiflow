import {
  FileText,
  FolderOpen,
  RotateCwClock,
  TriangleAlert,
  User,
} from 'lucide-react'

export const menuLink = [
  {
    href: '/dashboard',
    name: 'Início',
  },
  { href: '/central-de-aprendizado', name: 'Central de Aprendizado' },
  { href: '/acervo', name: 'Acervo' },
  { href: '/contextos', name: 'Contextos' },
]

export const dropdownMenuLink = [
  {
    href: '/perfil',
    icon: User,
    name: 'Perfil',
  },
  {
    href: '/acervo',
    icon: FileText,
    name: 'Acervo',
  },
  {
    href: '/contextos',
    icon: FolderOpen,
    name: 'Contextos',
  },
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
