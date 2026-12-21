import { describe, it, beforeAll, afterAll, beforeEach } from 'vitest'
import { {{Name}}Model } from './{{names-kebab}}.model.js'
import { connectDatabase, disconnectDatabase } from '../../lib/database.js'
import { env } from '../../config/env.js'

describe('{{Name}}Model', () => {
  beforeAll(async () => await connectDatabase(env.MONGODB_URI))
  afterAll(async () => await disconnectDatabase())
  beforeEach(async () => await {{Name}}Model.deleteMany({}))

  it.todo('saves a {{name}} with its name and timestamps')

  it.todo('trims the name before saving')

  it.todo('rejects a {{name}} without a name')

  it.todo('rejects an empty or whitespace-only name')

  it.todo('rejects a name longer than the maximum length')

  it.todo('drops unknown fields on create')

  it.todo('rejects an invalid name on update')

  it.todo('refreshes updatedAt on update')
})
