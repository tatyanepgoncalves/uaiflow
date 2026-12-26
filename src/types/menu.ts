import {
  CaseSensitive,
  FolderOpen,
  Letters,
  RotateCwClock,
  TriangleAlert,
  User,
} from 'lucide-react'

export const menuLink = [
  {
    href: '/dashboard',
    name: 'Início',
  },
  {
    href: '/central-de-aprendizado',
    name: 'Central de Aprendizado',
  },
]

export const dropdownMenuLink = [
  {
    href: '/perfil',
    icon: User,
    name: 'Perfil',
  },
  {
    href: '/idiomas',
    icon: CaseSensitive,
    name: 'Idiomas',
  },
  {
    href: '/acervo',
    icon: Letters,
    name: 'Acervo',
  },
  {
    href: '/contextos',
    icon: FolderOpen,
    name: 'Contextos',
  },
]

export const tabsOptionsPerfil = [
  { icon: User, title: 'Dados Pessoais & Conta', className: '' },
  {
    icon: RotateCwClock,
    title: 'Segurança & Senha',
    className: '',
  },
  {
    className: 'text-[#BA1A1A] dark:text-[#EF7A85]',
    icon: TriangleAlert,
    title: 'Zona de Perigo',
  },
]
