import { describe, it, beforeEach, afterEach, vi } from 'vitest'
import { create{{Name}}Service, type {{Name}}Service } from './{{names-kebab}}.service.js'
import { createFake{{Name}}Repository } from './{{names-kebab}}.repository.fake.js'

describe('{{name}} service', () => {
  let service: {{Name}}Service

  beforeEach(() => {
    vi.useFakeTimers()
    service = create{{Name}}Service(createFake{{Name}}Repository())
  })

  afterEach(() => vi.useRealTimers())

  describe('create', () => {
    it.todo('returns the new {{name}} with the given name')
  })

  describe('list', () => {
    it.todo('returns no {{names}} and a totalPages of 0 when none exist')

    it.todo('returns {{names}} in creation order')

    it.todo('returns the requested page with its pagination metadata')

    it.todo('lists a {{name}} with its new name after an update')

    it.todo('keeps the other {{names}} after one is removed')
  })

  describe('getOne', () => {
    it.todo('returns the {{name}} for an existing id')

    it.todo('throws NotFoundError for an unknown id')

    it.todo('throws NotFoundError for the id of a removed {{name}}')
  })

  describe('update', () => {
    it.todo('changes the name when one is given')

    it.todo('refreshes updatedAt and keeps createdAt')

    it.todo('throws NotFoundError for an unknown id')
  })

  describe('remove', () => {
    it.todo('throws NotFoundError when the {{name}} was already removed')

    it.todo('throws NotFoundError for an unknown id')
  })
})
