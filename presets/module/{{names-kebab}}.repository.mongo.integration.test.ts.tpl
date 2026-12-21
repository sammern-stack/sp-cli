import { afterAll, beforeAll } from 'vitest'
import { {{Name}}Model } from './{{names-kebab}}.model.js'
import { run{{Name}}RepositoryContract } from './{{names-kebab}}.repository.contract.js'
import { createMongo{{Name}}Repository } from './{{names-kebab}}.repository.mongo.js'
import { connectDatabase, disconnectDatabase } from '../../lib/database.js'
import { env } from '../../config/env.js'

beforeAll(async () => await connectDatabase(env.MONGODB_URI))
afterAll(async () => await disconnectDatabase())

run{{Name}}RepositoryContract('mongodb repo', () => ({
  repository: createMongo{{Name}}Repository(),
  cleanup: async () => {
    await {{Name}}Model.deleteMany({})
  }
}))
