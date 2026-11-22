export interface Objectives {
  createdAt: string
  description: string
  title: string
  id: string
  resolvedAt: string | null
  status: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED'
  type: 'GOAL' | 'DIFFICULTY'
  userContextId: string
}
