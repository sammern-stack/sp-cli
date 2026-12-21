import { describe, it } from 'vitest'

// const invalidStringValues = [
//   ['empty string', ''],
//   ['string with only spaces', '  '],
//   ['string with over the character limit', 'a'.repeat({{NAME}}_NAME_MAX_LENGTH + 1)]
// ]

describe('create{{Name}}Schema', () => {
  it.todo('passes with a valid name')

  it.todo('trims the whitespace around the name')

  it.todo('fails when the name is empty')

  it.todo('fails when the name is only spaces')

  it.todo('passes when the name is exactly at the maximum length')

  it.todo('fails when the name is longer than the maximum length')

  it.todo('fails when the name is missing')

  it.todo('fails when an unknown field is present')
})

describe('update{{Name}}Schema', () => {
  it.todo('passes with a valid name')

  it.todo('fails with an empty object')

  it.todo('trims the whitespace around the name')

  it.todo('fails when the name is empty')

  it.todo('fails when the name is longer than the maximum length')

  it.todo('fails when an unknown field is present')
})

describe('{{name}}CollectionQuerySchema', () => {
  it.todo('returns the default page and limit for an empty query')

  it.todo('converts page and limit strings into numbers')

  it.todo('fails when the limit is over the maximum')

  it.todo('fails when page or limit is zero or negative')

  it.todo('fails when page or limit is a decimal')

  it.todo('fails when page or limit is not a number')

  it.todo('fails when page or limit is an empty string')

  it.todo('fails when the query has an unknown field')
})
