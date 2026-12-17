import { pluralize } from './plural.js'

const WORD_BOUNDARY = /([a-z0-9])([A-Z])/g
const VALID_NAME = /^[a-z][a-z0-9]*(?:[-_][a-z0-9]+)*$/i

export const VALID_NAME_DESC = `-> Must start with a letter
-> May contain only letters, numbers, hyphens, and underscores
-> Must end with a letter or number
-> Must not contain consecutive separators (for example, "first--second" or "first__second")`

export type Names = {
  camel: string
  pascal: string
  kebab: string
  constant: string
  pluralCamel: string
  pluralPascal: string
  pluralKebab: string
}

const capitalize = (word: string): string => {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

const splitWords = (input: string): string[] => {
  return input
    .replace(WORD_BOUNDARY, '$1-$2')
    .split(/[-_]/)
    .map((word) => word.toLowerCase())
}

const pluralizeLastWord = (words: string[]): string[] => [
  ...words.slice(0, -1),
  ...words.slice(-1).map(pluralize),
]

const isValidName = (word: string): boolean => {
  return VALID_NAME.test(word)
}

const toCamelCase = (words: string[]): string => {
  return words.map((word, index) => (index === 0 ? word : capitalize(word))).join('')
}

const toPascalCase = (words: string[]): string => {
  return words.map(capitalize).join('')
}

const toKebabCase = (words: string[]): string => {
  return words.join('-')
}

const toConstantCase = (words: string[]): string => {
  return words.map((word) => word.toUpperCase()).join('_')
}

const throwInvalidName = (description: string): never => {
  throw new Error(`${description}, should follow the rules\n${VALID_NAME_DESC}`)
}

export const toNames = (input: string, plural?: string): Names => {
  if (!isValidName(input)) throwInvalidName(`Invalid name "${input}"`)
  if (plural !== undefined && !isValidName(plural)) {
    throwInvalidName(`Invalid plural name "${plural}"`)
  }

  const words = splitWords(input)
  const pluralWords = plural === undefined ? pluralizeLastWord(words) : splitWords(plural)

  return {
    camel: toCamelCase(words),
    pascal: toPascalCase(words),
    kebab: toKebabCase(words),
    constant: toConstantCase(words),
    pluralCamel: toCamelCase(pluralWords),
    pluralPascal: toPascalCase(pluralWords),
    pluralKebab: toKebabCase(pluralWords),
  }
}
