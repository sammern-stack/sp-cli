import { describe, it, expect } from 'vitest'
import { pluralize } from './plural.js'

describe('pluralize', () => {
  it('appends an s by default for a regular word', () => {
    expect(pluralize('list')).toBe('lists')
  })

  it('replaces y with ies when a consonant comes before the y', () => {
    expect(pluralize('story')).toBe('stories')
  })

  it('appends s when a vowel comes before the y', () => {
    expect(pluralize('key')).toBe('keys')
  })

  const esEndings = [
    ['s', 'bus', 'buses'],
    ['x', 'box', 'boxes'],
    ['z', 'buzz', 'buzzes'],
    ['ch', 'match', 'matches'],
    ['sh', 'dish', 'dishes'],
  ]

  it.each(esEndings)('appends es when the word ends with %s', (_ending, word, expected) => {
    expect(pluralize(word)).toBe(expected)
  })

  it("appends s when a word contains but doesn't end with it", () => {
    expect(pluralize('shop')).toBe('shops')
  })
})
