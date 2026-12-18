import { Router } from 'express'
import type { {{Name}}Controller } from './{{name-kebab}}.controller.js'

export const create{{Name}}Router = (controller: {{Name}}Controller) => {
  const router = Router()
  return router
}
