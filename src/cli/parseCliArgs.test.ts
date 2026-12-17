import { describe, it, expect } from 'vitest'
import { parseCliArgs } from './parseCliArgs.js'

describe('parseCliArgs', () => {
  it('parses the command, preset and name, with no flags given', () => {
    expect(parseCliArgs(['make', 'module', 'lists'])).toEqual({
      command: 'make',
      preset: 'module',
      name: 'lists',
      dryRun: false,
      force: false,
      plural: undefined,
    })
  })

  const validFlags = [
    ['--dry-run', 'dryRun'],
    ['-n', 'dryRun'],
    ['--force', 'force'],
    ['-f', 'force'],
  ]

  it.each(validFlags)('parses the flag %s as true when provided', (flag, flagName) => {
    expect(parseCliArgs(['make', 'module', 'lists', flag])).toEqual({
      command: 'make',
      preset: 'module',
      name: 'lists',
      dryRun: flagName === 'dryRun',
      force: flagName === 'force',
    })
  })

  it('throws on an unknown flag', () => {
    expect(() => parseCliArgs(['make', 'module', 'lists', '--fast'])).toThrow('--fast')
  })

  it('throws on an unknown command', () => {
    expect(() => parseCliArgs(['mkae', 'module', 'lists'])).toThrow('Unknown command "mkae"')
  })

  const wrongArgumentCounts = [
    [],
    ['make'],
    ['make', 'module'],
    ['make', 'module', 'lists', 'extra'],
  ]

  it.each(wrongArgumentCounts)('throws the usage message for: %j', (...argv) => {
    expect(() => parseCliArgs(argv)).toThrow('Usage: sp make <preset> <name>')
  })

  it('reads the value after the --plural flag', () => {
    expect(parseCliArgs(['make', 'module', 'person', '--plural', 'people'])).toEqual({
      command: 'make',
      preset: 'module',
      name: 'person',
      dryRun: false,
      force: false,
      plural: 'people',
    })
  })

  it('throws when the --plural has no value', () => {
    expect(() => parseCliArgs(['make', 'module', 'person', '--plural'])).toThrow('--plural')
  })
})
