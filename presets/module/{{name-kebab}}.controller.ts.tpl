import type { {{Name}}Service } from './{{name-kebab}}.service.js'

export const create{{Name}}Controller = (service: {{Name}}Service) => ({})

export type {{Name}}Controller = ReturnType<typeof create{{Name}}Controller>
