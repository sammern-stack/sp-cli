import { toNames, type Names } from '../generator/names.js'
import { render } from '../generator/render.js'
import { renderPreset } from '../generator/renderPreset.js'
import { applyPlan } from '../plan/applyPlan.js'
import { buildPlan, type PlanEntry } from '../plan/buildPlan.js'
import { choosePresetsDir, type SelectedPresetsDir } from '../preset/choosePresetsDir.js'
import { loadPreset, type Preset } from '../preset/loadPreset.js'
import { findProjectRoot } from '../project/findProjectRoot.js'
import { parseCliArgs, type CliArgs } from './parseCliArgs.js'

export type RunOptions = {
  cwd: string
  presetsDir: string
}

type RunMessage = {
  presetName: string
  source: SelectedPresetsDir['source']
  paths: string
  nextSteps: string[]
  isDryRun: boolean
}

const listPaths = (plan: PlanEntry[]): string => plan.map((entry) => entry.relativePath).join('\n')

const renderSteps = (steps: string[], names: Names): string =>
  steps.map((step) => `- ${render(step, names)}`).join('\n')

const buildRunMessage = ({
  presetName,
  source,
  paths,
  nextSteps,
  isDryRun,
}: RunMessage): string => {
  const lines = [`Preset: ${presetName} (${source})`]

  if (isDryRun) {
    lines.push('Would create:', paths)
  } else {
    lines.push('Created:', paths)
    if (nextSteps.length > 0) {
      lines.push('Next steps:', ...nextSteps.map((step) => `- ${step}`))
    }
  }

  return lines.join('\n')
}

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
  const plan = buildPlan(projectRoot, renderPreset(preset, names))

  if (!args.dryRun) await applyPlan(plan, { force: args.force })

  return buildRunMessage({
    presetName: args.preset,
    source,
    paths: listPaths(plan),
    nextSteps: preset.config.nextSteps.map((step) => render(step, names)),
    isDryRun: args.dryRun,
  })
}
