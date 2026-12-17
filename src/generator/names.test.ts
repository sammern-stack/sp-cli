import { describe, expect, it } from 'vitest'
import { toNames } from './names.js'

describe('toNames', () => {
  it('returns every form for a single-word name', () => {
    expect(toNames('list')).toEqual({
      camel: 'list',
      pascal: 'List',
      kebab: 'list',
      constant: 'LIST',
      pluralCamel: 'lists',
      pluralPascal: 'Lists',
      pluralKebab: 'lists',
    })
  })

  it.each(['user-profile', 'user_profile', 'userProfile', 'UserProfile'])(
    'converts "%s" to the same three casings',
    (input) => {
      expect(toNames(input)).toMatchObject({
        camel: 'userProfile',
        pascal: 'UserProfile',
        kebab: 'user-profile',
      })
    },
  )

  const validateDigits: [input: string, expected: Partial<ReturnType<typeof toNames>>][] = [
    [
      'api-v2',
      {
        camel: 'apiV2',
        pascal: 'ApiV2',
        kebab: 'api-v2',
      },
    ],
    [
      'apiV2',
      {
        camel: 'apiV2',
        pascal: 'ApiV2',
        kebab: 'api-v2',
      },
    ],
    [
      'ApiV2',
      {
        camel: 'apiV2',
        pascal: 'ApiV2',
        kebab: 'api-v2',
      },
    ],
    [
      'v2Api',
      {
        camel: 'v2Api',
        pascal: 'V2Api',
        kebab: 'v2-api',
      },
    ],
  ]

  it.each(validateDigits)('digits stay on the word they belong to: %s', (input, expected) => {
    expect(toNames(input)).toMatchObject(expected)
  })

  const invalidNames = [
    ['empty string', ''],
    ['starts with digit', '2boards'],
    ['starts with a separator', '-boards'],
    ['has two separators in a row', 'boards--api'],
    ['has an invalid character (not a letter, digit, - or _)', 'boa$rd!s'],
  ]

  it.each(invalidNames)('throws when the name %s', (_description, input) => {
    expect(() => toNames(input)).toThrow(/Invalid name/)
  })

  it('pluralizes only the last word of a multi-word name', () => {
    expect(toNames('user-profile')).toMatchObject({
      pluralCamel: 'userProfiles',
      pluralPascal: 'UserProfiles',
      pluralKebab: 'user-profiles',
    })
  })

  it.each([
    ['only words', 'user-profile', 'USER_PROFILE'],
    ['words and digits', 'api-v2', 'API_V2'],
  ])('joins upper-case words with underscores for names with %s', (_reason, name, expected) => {
    expect(toNames(name)).toMatchObject({ constant: expected })
  })

  it('applies the es plural rule to the last word', () => {
    const result = toNames('tax-box')
    expect(result.pluralKebab).toBe('tax-boxes')
  })

  it('uses the given plural for the plural forms only', () => {
    expect(toNames('person', 'people')).toMatchObject({
      camel: 'person',
      pluralCamel: 'people',
      pluralPascal: 'People',
      pluralKebab: 'people',
    })
  })

  it('splits a multi-word plural into every plural casing', () => {
    expect(toNames('sales-person', 'sales-people')).toMatchObject({
      pluralCamel: 'salesPeople',
      pluralPascal: 'SalesPeople',
      pluralKebab: 'sales-people',
    })
  })

  it('throws naming the plural when the plural is invalid', () => {
    expect(() => toNames('person', '2people')).toThrow('Invalid plural name "2people"')
  })
})
