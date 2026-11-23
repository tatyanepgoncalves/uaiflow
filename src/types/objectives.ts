export interface Objectives {
  createdAt: string
  description: string
  id: string
  resolvedAt: string | null
  status: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED'
  title: string
  type: 'GOAL' | 'DIFFICULTY'
  userContextId: string
}
