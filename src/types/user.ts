export interface User {
  avatarUrl: string | null

  createdAt: string
  email: string | null
  id: string
  name: string
  nativeLanguage: string | null
  password: string
  professionArea: string
  role: 'ADMIN' | 'MEMBER'
  slug: string
  updatedAt: string | null
}
