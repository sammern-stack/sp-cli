import { afterEach, beforeEach, describe, it } from 'vitest'
import type { {{Name}}Repository } from './{{names-kebab}}.types.js'

type CreateContext = {
  repository: {{Name}}Repository
  cleanup?: () => Promise<void>
}

export function run{{Name}}RepositoryContract(
  name: string,
  createContext: () => CreateContext | Promise<CreateContext>
) {
  describe(name, () => {
    let context: CreateContext

    beforeEach(async () => {
      context = await createContext()
    })

    afterEach(async () => {
      await context.cleanup?.()
    })

    it.todo('creates a {{name}} with a hex id and matching timestamps')

    it.todo('keeps {{names}} with the same name as separate records')

    it.todo('finds a created {{name}} by its id')

    it.todo('updates the given fields, keeps the rest and refreshes updatedAt')

    describe('for a malformed id', () => {
      it.todo('returns null for findById')

      it.todo('returns null from update')

      it.todo('returns false for delete')
    })

    it.todo('returns null for a well-formed id that does not exist')

    it.todo('deletes a {{name}} and returns false when deleting it again')

    it.todo('keeps stored data unchanged when a returned {{name}} is mutated')

    it.todo('returns {{names}} in creation order')

    it.todo('returns at most `limit` {{names}} per page and the full count as `total`')

    it.todo('returns the remaining {{names}} on the last page')

    it.todo('returns an empty page after the last one, with `total` unchanged')

    it.todo('returns every {{name}} exactly once across all pages')

    it.todo('returns no {{names}} and a total of 0 when the store is empty')
  })
}
