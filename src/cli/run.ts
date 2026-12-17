import { toNames } from '../generator/names.js'
import { renderPreset } from '../generator/renderPreset.js'
import { applyPlan } from '../plan/applyPlan.js'
import { buildPlan, type PlanEntry } from '../plan/buildPlan.js'
import { choosePresetsDir } from '../preset/choosePresetsDir.js'
import { loadPreset } from '../preset/loadPreset.js'
import { findProjectRoot } from '../project/findProjectRoot.js'
import { parseCliArgs } from './parseCliArgs.js'

export type RunOptions = {
  cwd: string
  presetsDir: string
}

const listPaths = (plan: PlanEntry[]): string => plan.map((entry) => entry.relativePath).join('\n')

/**
 * Runs a command from start to finish.
 * @returns the message for the user: the created files, or with `--dry-run`, the files
 * that would be created (nothing is written)
 * @throws errors from each step, unchanged
 */
export const run = async (argv: string[], options: RunOptions): Promise<string> => {
  const args = parseCliArgs(argv)
  const projectRoot = findProjectRoot(options.cwd)
  const { presetsDir, source } = choosePresetsDir(projectRoot, options.presetsDir, args.preset)
  const preset = await loadPreset(presetsDir, args.preset)
  const names = toNames(args.name, args.plural)
  const files = renderPreset(preset, names)
  const plan = buildPlan(projectRoot, files)
  const header = `Preset: ${args.preset} (${source})`
  const paths = listPaths(plan)

  if (args.dryRun) return `${header}\nWould create:\n${paths}`

  await applyPlan(plan, { force: args.force })
  return `${header}\nCreated:\n${paths}`
}
