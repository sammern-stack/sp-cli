import mongoose from 'mongoose'
import { {{NAME}}_NAME_MAX_LENGTH } from './{{names-kebab}}.constants.js'

const {{name}}Schema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
      maxLength: {{NAME}}_NAME_MAX_LENGTH
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
)

{{name}}Schema.index({ createdAt: 1, _id: 1 })

export const {{Name}}Model = mongoose.model('{{Name}}', {{name}}Schema, '{{names}}')
export type {{Name}}Document = mongoose.InferSchemaType<typeof {{name}}Schema>
