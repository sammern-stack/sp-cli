import { z } from 'zod'
import {
  {{NAME}}_COLLECTION_DEFAULT_LIMIT,
  {{NAME}}_COLLECTION_DEFAULT_PAGE,
  {{NAME}}_COLLECTION_MAX_LIMIT,
  {{NAME}}_NAME_MAX_LENGTH
} from './{{names-kebab}}.constants.js'
import { createListQuerySchema } from '../../shared/schemas/pagination.schema.js'

export const create{{Name}}Schema = z.strictObject({
  name: z.string().trim().min(1).max({{NAME}}_NAME_MAX_LENGTH)
})

export const update{{Name}}Schema = create{{Name}}Schema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    error: 'Provide at least one field to update'
  })

export const {{name}}CollectionQuerySchema = createListQuerySchema({
  defaultPage: {{NAME}}_COLLECTION_DEFAULT_PAGE,
  defaultLimit: {{NAME}}_COLLECTION_DEFAULT_LIMIT,
  maxLimit: {{NAME}}_COLLECTION_MAX_LIMIT
})

export type Create{{Name}}Input = z.infer<typeof create{{Name}}Schema>
export type Update{{Name}}Input = z.infer<typeof update{{Name}}Schema>
export type {{Name}}CollectionQuery = z.infer<typeof {{name}}CollectionQuerySchema>
