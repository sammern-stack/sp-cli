import type { {{Name}}Repository } from './{{name-kebab}}.types.js'

export const create{{Name}}Service = (repository: {{Name}}Repository) => ({})

export type {{Name}}Service = ReturnType<typeof create{{Name}}Service>
