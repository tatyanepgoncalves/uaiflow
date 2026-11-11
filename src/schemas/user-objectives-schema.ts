import { z } from 'zod'

export const userObjectiveTypeEnum = z.enum(['GOAL', 'DIFFICULTY'])
export const userObjectiveStatusEnum = z.enum([
  'ACTIVE',
  'RESOLVED',
  'ARCHIVED',
])

export const listUserObjectiveSchema = z.object({
  status: userObjectiveStatusEnum.optional(),
  type: userObjectiveTypeEnum.optional(),
})

export type ListUserObjectivesFilters = z.infer<typeof listUserObjectiveSchema>

export const createUserObjectiveSchema = z.object({
  description: z.string().min(2),
  title: z.string().min(2),
  type: userObjectiveTypeEnum,
})

export type CreateUserObjectivesBody = z.infer<typeof createUserObjectiveSchema>

export const updateUserObjectiveSchema = z
  .object({
    description: z.string().min(2).optional(),
    status: userObjectiveStatusEnum,
    title: z.string().min(2).optional(),
  })
  .partial()

export type UpdateUserObjectiveBody = z.infer<typeof updateUserObjectiveSchema>
