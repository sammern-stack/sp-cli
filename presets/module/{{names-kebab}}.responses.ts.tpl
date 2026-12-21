import { z } from 'zod'
import { objectIdSchema } from '../../shared/schemas/objectId.schema.js'
import { paginationMetaSchema } from '../../shared/schemas/pagination.schema.js'

export const {{name}}ResponseSchema = z.object({
  id: objectIdSchema,
  name: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime()
})

export const {{name}}EnvelopeSchema = z.object({
  data: {{name}}ResponseSchema
})

export const {{name}}CollectionEnvelopeSchema = z.object({
  data: z.array({{name}}ResponseSchema),
  meta: paginationMetaSchema
})

export type {{Name}}Response = z.infer<typeof {{name}}ResponseSchema>
export type {{Name}}Envelope = z.infer<typeof {{name}}EnvelopeSchema>
export type {{Name}}CollectionEnvelope = z.infer<typeof {{name}}CollectionEnvelopeSchema>
