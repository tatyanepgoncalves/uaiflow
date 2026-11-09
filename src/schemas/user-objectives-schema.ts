import { z } from 'zod'

export const userObjectiveTypeEnum = z.enum(['GOAL', 'DIFFICULTY'])
export const userObjectiveStatusEnum = z.enum([
  'ACTIVE',
  'RESOLVED',
  'ARCHIVED',
])

export const listUserObjectiveSchema = z.object({
  status: userObjectiveTypeEnum,
  type: userObjectiveTypeEnum,
})

export type ListUserObjectivesFilters = z.infer<typeof listUserObjectiveSchema>

export const createUserObjectiveSchema = z.object({
  description: z.string().min(2).trim(),
  status: userObjectiveStatusEnum.default('ACTIVE'),
  type: userObjectiveTypeEnum,
})

export type CreateUserObjectivesBody = z.infer<typeof createUserObjectiveSchema>
