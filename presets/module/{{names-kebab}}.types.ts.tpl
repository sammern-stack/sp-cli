import type { Create{{Name}}Input, Update{{Name}}Input } from './{{names-kebab}}.schema.js'

export type {{Name}} = {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export type {{Name}}Repository = {
  create: ({{name}}: Create{{Name}}Input) => Promise<{{Name}}>
  findAll: (params: { page: number, limit: number }) => Promise<{ items: {{Name}}[]; total: number }>
  findById: ({{name}}Id: string) => Promise<{{Name}} | null>
  update: ({{name}}Id: string, updates: Update{{Name}}Input) => Promise<{{Name}} | null>
  delete: ({{name}}Id: string) => Promise<boolean>
}
