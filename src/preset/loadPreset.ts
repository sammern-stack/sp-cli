import path from 'node:path'
import { readdir } from 'node:fs/promises'
import { readPresetConfig } from './readPresetConfig.js'
import { readPresetTemplates } from './readPresetTemplates.js'
import type { PresetConfig } from './readPresetConfig.js'
import type { PresetTemplate } from './readPresetTemplates.js'

export type Preset = {
  name: string
  config: PresetConfig
  templates: PresetTemplate[]
}

const listPresetNames = async (presetsDir: string): Promise<string[]> => {
  const entries = await readdir(presetsDir, { withFileTypes: true })
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b))
}

/**
 * Loads the preset called `name` from `presetsDir`: its config and its templates.
 * @throws if the config is missing or invalid, or if there are no templates, or for unknown preset name
 */
export const loadPreset = async (presetsDir: string, name: string): Promise<Preset> => {
  const presets = await listPresetNames(presetsDir)
  if (!presets.includes(name)) {
    throw new Error(`Unknown preset name "${name}". Available presets: ${presets.join(', ')}`)
  }

  const presetDir = path.join(presetsDir, name)
  const [config, templates] = await Promise.all([
    readPresetConfig(presetDir),
    readPresetTemplates(presetDir),
  ])
  return { name, config, templates }
}
