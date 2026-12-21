import type { Request, Response } from 'express'
import type { {{Name}}Service } from './{{names-kebab}}.service.js'
import { getValidated } from '../../shared/middleware/validate.js'
import type {
  Update{{Name}}Input,
  Create{{Name}}Input,
  {{Name}}CollectionQuery
} from './{{names-kebab}}.schema.js'
import type { IdParam } from '../../shared/schemas/objectId.schema.js'

export const create{{Name}}Controller = (service: {{Name}}Service) => ({
  create: async (_req: Request, res: Response) => {
    const body = getValidated<Create{{Name}}Input>(res, 'body')
    const new{{Name}} = await service.create(body)
    res.status(201).json({ data: new{{Name}} })
  },
  list: async (_req: Request, res: Response) => {
    const query = getValidated<{{Name}}CollectionQuery>(res, 'query')
    const { items, page, limit, total, totalPages } = await service.list(query)
    res
      .status(200)
      .json({ data: items, meta: { page, limit, total, totalPages } })
  },
  getOne: async (_req: Request, res: Response) => {
    const params = getValidated<IdParam>(res, 'params')
    const {{name}} = await service.getOne(params.id)
    res.status(200).json({ data: {{name}} })
  },
  update: async (_req: Request, res: Response) => {
    const params = getValidated<IdParam>(res, 'params')
    const body = getValidated<Update{{Name}}Input>(res, 'body')
    const updated = await service.update(params.id, body)
    res.status(200).json({ data: updated })
  },
  remove: async (_req: Request, res: Response) => {
    const params = getValidated<IdParam>(res, 'params')
    await service.remove(params.id)
    res.status(204).send()
  }
})

export type {{Name}}Controller = ReturnType<typeof create{{Name}}Controller>
