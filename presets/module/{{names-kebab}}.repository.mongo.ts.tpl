import { withDatabaseErrorHandling } from '../../lib/database.js'
import { {{Name}}Model, type {{Name}}Document } from './{{names-kebab}}.model.js'
import type { {{Name}}, {{Name}}Repository } from './{{names-kebab}}.types.js'
import mongoose from 'mongoose'

const isValidId = (id: string) => mongoose.isObjectIdOrHexString(id)

type Mongoose{{Name}} = {{Name}}Document & { _id: mongoose.Types.ObjectId }
const normalize{{Name}} = ({{name}}: Mongoose{{Name}}): {{Name}} => ({
  id: {{name}}._id.toString(),
  name: {{name}}.name,
  createdAt: {{name}}.createdAt,
  updatedAt: {{name}}.updatedAt
})

export const createMongo{{Name}}Repository = (): {{Name}}Repository => ({
  create: ({{name}}) =>
    withDatabaseErrorHandling(async () => {
      const doc = await {{Name}}Model.create({{name}})
      return normalize{{Name}}(doc.toObject())
    }),
  findAll: ({ page, limit }) =>
    withDatabaseErrorHandling(async () => {
      const [docs, total] = await Promise.all([
        {{Name}}Model.find()
          .sort({ createdAt: 1, _id: 1 })
          .skip((page - 1) * limit)
          .limit(limit)
          .lean(),
        {{Name}}Model.countDocuments()
      ])
      return { items: docs.map(normalize{{Name}}), total }
    }),
  findById: (id) =>
    withDatabaseErrorHandling(async () => {
      if (!isValidId(id)) return null

      const doc = await {{Name}}Model.findById(id).lean()
      return doc ? normalize{{Name}}(doc) : null
    }),
  update: (id, updates) =>
    withDatabaseErrorHandling(async () => {
      if (!isValidId(id)) return null

      const doc = await {{Name}}Model.findByIdAndUpdate(id, updates, {
        returnDocument: 'after',
        runValidators: true
      }).lean()

      return doc ? normalize{{Name}}(doc) : null
    }),
  delete: (id) =>
    withDatabaseErrorHandling(async () => {
      if (!isValidId(id)) return false
      const deleted = await {{Name}}Model.deleteOne({ _id: id })
      return deleted.deletedCount === 1
    })
})
