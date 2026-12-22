import { Router } from 'express'
import { validate } from '../../shared/middleware/validate.js'
import {
  create{{Name}}Schema,
  update{{Name}}Schema,
  {{name}}CollectionQuerySchema
} from './{{names-kebab}}.schema.js'
import { idParamSchema } from '../../shared/schemas/objectId.schema.js'
import { create{{Name}}Controller } from './{{names-kebab}}.controller.js'
import type { {{Name}}Service } from './{{names-kebab}}.service.js'

export const create{{Name}}Router = (service: {{Name}}Service) => {
  const router = Router()
  const controller = create{{Name}}Controller(service)

  router
    .route('/')
    .post(validate(create{{Name}}Schema), controller.create)
    .get(validate({{name}}CollectionQuerySchema, 'query'), controller.list)

  router
    .route('/:id')
    .get(validate(idParamSchema, 'params'), controller.getOne)
    .patch(
      validate(idParamSchema, 'params'),
      validate(update{{Name}}Schema),
      controller.update
    )
    .delete(validate(idParamSchema, 'params'), controller.remove)

  return router
}
