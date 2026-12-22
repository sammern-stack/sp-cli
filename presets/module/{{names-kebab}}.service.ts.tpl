import { NotFoundError } from '../../shared/errors/customErrors.js'
import {
  {{NAME}}_COLLECTION_DEFAULT_PAGE,
  {{NAME}}_COLLECTION_DEFAULT_LIMIT
} from './{{names-kebab}}.constants.js'
import type {
  Create{{Name}}Input,
  Update{{Name}}Input,
  {{Name}}CollectionQuery
} from './{{names-kebab}}.schema.js'
import type { {{Name}}Repository } from './{{names-kebab}}.types.js'

const {{name}}NotFound = ({{name}}Id: string) => {
  return new NotFoundError('{{Name}} not found', { {{name}}Id })
}

export const create{{Name}}Service = (repository: {{Name}}Repository) => ({
  create: (input: Create{{Name}}Input) => repository.create(input),
  list: async (params?: {{Name}}CollectionQuery) => {
    const query = params ?? {
      page: {{NAME}}_COLLECTION_DEFAULT_PAGE,
      limit: {{NAME}}_COLLECTION_DEFAULT_LIMIT
    }
    const result = await repository.findAll(query)
    const totalPages =
      result.total === 0 ? 0 : Math.ceil(result.total / query.limit)
    return {
      items: result.items,
      total: result.total,
      totalPages,
      page: query.page,
      limit: query.limit
    }
  },
  getOne: async ({{name}}Id: string) => {
    const {{name}} = await repository.findById({{name}}Id)
    if (!{{name}}) throw {{name}}NotFound({{name}}Id)
    return {{name}}
  },
  update: async ({{name}}Id: string, updates: Update{{Name}}Input) => {
    const updated = await repository.update({{name}}Id, updates)
    if (!updated) throw {{name}}NotFound({{name}}Id)
    return updated
  },
  remove: async ({{name}}Id: string) => {
    const deleted = await repository.delete({{name}}Id)
    if (!deleted) throw {{name}}NotFound({{name}}Id)
  }
})

export type {{Name}}Service = ReturnType<typeof create{{Name}}Service>
