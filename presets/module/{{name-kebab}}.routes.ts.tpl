import { Router } from 'express'
import type { {{Name}}Service } from './{{name-kebab}}.service.js'

export const create{{Name}}Router = (service: {{Name}}Service) => {
  const router = Router()
  return router
}
