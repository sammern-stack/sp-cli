import { randomBytes } from 'node:crypto'
import type { {{Name}}, {{Name}}Repository } from './{{names-kebab}}.types.js'

export const createFake{{Name}}Repository = (): {{Name}}Repository => {
  const {{names}} = new Map<string, {{Name}}>()

  return {
    create: async ({{name}}) => {
      const now = new Date()
      const new{{Name}} = {
        id: randomBytes(12).toString('hex'),
        name: {{name}}.name,
        createdAt: now,
        updatedAt: now
      }
      {{names}}.set(new{{Name}}.id, new{{Name}})
      return structuredClone(new{{Name}})
    },
    findAll: async (params) => {
      const all{{Names}} = [...{{names}}.values()]
      const start = (params.page - 1) * params.limit
      const paginated{{Names}} = all{{Names}}.slice(start, start + params.limit)
      return {
        items: structuredClone(paginated{{Names}}),
        total: all{{Names}}.length
      }
    },
    findById: async ({{name}}Id) => structuredClone({{names}}.get({{name}}Id)) ?? null,
    update: async ({{name}}Id, updates) => {
      const {{name}} = {{names}}.get({{name}}Id)
      if ({{name}} === undefined) return null

      const updated{{Name}} = {
        ...{{name}},
        ...updates,
        updatedAt: new Date()
      }

      {{names}}.set({{name}}Id, updated{{Name}})
      return structuredClone(updated{{Name}})
    },
    delete: async ({{name}}Id) => {{names}}.delete({{name}}Id)
  }
}
