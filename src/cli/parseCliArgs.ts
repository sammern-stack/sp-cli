import { parseArgs } from 'node:util'

export type CliArgs = {
  command: string
  preset: string
  name: string
  dryRun: boolean
  force: boolean
  plural: string | undefined
}

const USAGE = 'Usage: sp make <preset> <name> [--plural <name>] [--dry-run] [--force]'

/**
 * Parses the words after `sp` into a command, its arguments and flags.
 * @throws if a flag is unknown, the argument count is wrong, or the command is unknown
 */
export const parseCliArgs = (argv: string[]): CliArgs => {
  const { values, positionals } = parseArgs({
    args: argv,
    options: {
      ['dry-run']: { type: 'boolean', short: 'n' },
      force: { type: 'boolean', short: 'f' },
      plural: { type: 'string' },
    },
    allowPositionals: true,
    strict: true,
  })
  const [command, preset, name] = positionals

  if (!command || !preset || !name || positionals.length > 3) {
    throw new Error(`Invalid number of arguments\n${USAGE}`)
  }

  if (command !== 'make') {
    throw new Error(`Unknown command "${command}"\n${USAGE}`)
  }

  return {
    command,
    preset,
    name,
    dryRun: values['dry-run'] ?? false,
    force: values.force ?? false,
    plural: values.plural,
  }
}
