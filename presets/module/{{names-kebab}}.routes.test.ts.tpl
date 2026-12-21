import { describe, it, beforeEach } from 'vitest'
import express, { type Express } from 'express'
import { errorHandler } from '../../shared/middleware/errorHandler.js'
import { createFake{{Name}}Repository } from './{{names-kebab}}.repository.fake.js'
import { create{{Name}}Service } from './{{names-kebab}}.service.js'
import { create{{Name}}Router } from './{{names-kebab}}.routes.js'

describe('{{name}} routes', () => {
  let app: Express
  const BASE_URL = '/api/v1/{{names-kebab}}'

  beforeEach(() => {
    app = express()
    app.use(express.json())
    app.use(BASE_URL, create{{Name}}Router(create{{Name}}Service(createFake{{Name}}Repository())))
    app.use(errorHandler)
  })

  describe(`POST ${BASE_URL}`, () => {
    it.todo('returns 201 with the new {{name}} and ISO timestamps')

    it.todo('lists the new {{name}} in the next GET')

    it.todo('returns 400 when the name is empty')

    it.todo('returns 400 when an unknown field is sent')

    it.todo('returns 400 INVALID_JSON for a malformed JSON body')
  })

  describe(`GET ${BASE_URL}`, () => {
    it.todo('returns {{names}} in creation order')

    it.todo('returns an empty data array when there are no {{names}}')

    it.todo('returns the default pagination meta for an empty query')

    it.todo('returns the requested page and its pagination meta')

    it.todo('returns an empty data array for a page past the last one')

    it.todo('returns 400 when the limit is over the maximum')

    it.todo('returns 400 when page is not a number')

    it.todo('returns 400 when the query has an unknown field')

    it.todo('returns 400 when the same query key is sent twice')
  })

  describe(`GET ${BASE_URL}/:id`, () => {
    it.todo('returns 200 with the {{name}} for an existing id')

    it.todo('returns 404 for a well-formed id that does not exist')

    it.todo('returns 400 for a malformed id')
  })

  describe(`PATCH ${BASE_URL}/:id`, () => {
    it.todo('changes the given fields and keeps the rest')

    it.todo('returns the updated {{name}} in the next GET')

    it.todo('returns 400 for an empty body')

    it.todo('returns 400 when the name is empty')

    it.todo('returns 400 when an unknown field is sent')

    it.todo('returns 400 for a malformed id, even with a valid body')

    it.todo('returns 404 for a well-formed id that does not exist')
  })

  describe(`DELETE ${BASE_URL}/:id`, () => {
    it.todo('returns 204 with an empty body')

    it.todo('returns 404 for the removed {{name}} and leaves it out of the list')

    it.todo('returns 400 for a malformed id')

    it.todo('returns 404 for a well-formed id that does not exist')

    it.todo('returns 404 when removing the same {{name}} twice')
  })
})
