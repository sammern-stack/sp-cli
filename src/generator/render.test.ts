import { describe, it, expect } from 'vitest'
import { render } from './render.js'
import type { Names } from './names.js'

describe('render', () => {
  const names: Names = {
    camel: 'userProfile',
    pascal: 'UserProfile',
    kebab: 'user-profile',
    constant: 'USER_PROFILE',
    pluralCamel: 'userProfiles',
    pluralPascal: 'UserProfiles',
    pluralKebab: 'user-profiles',
  }

  it('returns template without placeholder unchanged', () => {
    const template = `export const something = () => {}`
    expect(render(template, names)).toBe(template)
  })

  it('replaces every {{name}} with the camel-case name', () => {
    const template = `const {{name}} = create({{name}})`
    expect(render(template, names)).toBe(`const userProfile = create(userProfile)`)
  })

  it('replaces {{Name}} with pascal case and {{name-kebab}} with kebab case', () => {
    const template = [
      "import { {{Name}} } from './{{name-kebab}}.js'",
      'export const {{name}} = new {{Name}}()',
    ].join('\n')
    expect(render(template, names)).toBe(
      [
        "import { UserProfile } from './user-profile.js'",
        'export const userProfile = new UserProfile()',
      ].join('\n'),
    )
  })

  const invalidPlaceholders = [
    ['wrong case', 'const {{NAME-kebab}} = 1'],
    ['wrong separator', 'import { x } from ./{{name_kebab}}.js'],
    ['misspelling', 'const {{nmae}} = 1'],
    ['padding spaces', 'const {{ name }} = 1'],
  ]

  it.each(invalidPlaceholders)(
    'throws on an unknown placeholders: %s',
    (_description, template) => {
      expect(() => render(template, names)).toThrow(/Unknown placeholder/)
    },
  )

  it('names the unknown placeholder in the error message', () => {
    expect(() => render('const {{nmae}} = 1', names)).toThrow('"{{nmae}}"')
  })

  const newPluralPlaceholders = [
    ['{{names}}', 'const {{names}} = 1', 'const userProfiles = 1'],
    ['{{Names}}', 'const {{Names}} = 1', 'const UserProfiles = 1'],
    ['{{names-kebab}}', "const path = './{{names-kebab}}'", "const path = './user-profiles'"],
  ]

  it.each(newPluralPlaceholders)(
    'replaces %s with the plural name in that casing',
    (_placeholder, example, expected) => {
      expect(render(example, names)).toBe(expected)
    },
  )

  it('replaces {{NAME}} with the constant-case name', () => {
    expect(render('const {{NAME}} = 1', names)).toBe('const USER_PROFILE = 1')
  })

  it('replaces {{name}} and {{names}} separately in the same template', () => {
    expect(render("const {{name}} = '{{names}}'", names)).toBe("const userProfile = 'userProfiles'")
  })
})
