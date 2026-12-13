import path from 'node:path'
import { toNames } from '../generator/names.js'
import { renderPreset } from '../generator/renderPreset.js'
import { applyPlan } from '../plan/applyPlan.js'
import { buildPlan, type PlanEntry } from '../plan/buildPlan.js'
import { loadPreset } from '../preset/loadPreset.js'
import { findProjectRoot } from '../project/findProjectRoot.js'
import { parseCliArgs } from './parseCliArgs.js'

export type RunOptions = {
  cwd: string
  presetsDir: string
}

const listPaths = (projectRoot: string, plan: PlanEntry[]): string =>
  plan.map((entry) => path.relative(projectRoot, entry.path)).join('\n')

/**
 * Runs a command from start to finish.
 * @returns the message for the user: the created files, or with `--dry-run`, the files
 * that would be created (nothing is written)
 * @throws errors from each step, unchanged
 */
export const run = async (argv: string[], options: RunOptions): Promise<string> => {
  const args = parseCliArgs(argv)
  const preset = await loadPreset(options.presetsDir, args.preset)
  const names = toNames(args.name)
  const projectRoot = findProjectRoot(options.cwd)
  const files = renderPreset(preset, names)
  const plan = buildPlan(projectRoot, files)
  const paths = listPaths(projectRoot, plan)

  if (args.dryRun) return `Would create:\n${paths}`

  await applyPlan(plan, { force: args.force })
  return `Created:\n${paths}`
}
