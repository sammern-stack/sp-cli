import path from 'node:path'
import { readPresetConfig } from './readPresetConfig.js'
import { readPresetTemplates } from './readPresetTemplates.js'
import type { PresetConfig } from './readPresetConfig.js'
import type { PresetTemplate } from './readPresetTemplates.js'

export type Preset = {
  name: string
  config: PresetConfig
  templates: PresetTemplate[]
}

/**
 * Loads the preset called `name` from `presetsDir`: its config and its templates.
 * @throws if the config is missing or invalid, or if there are no templates
 */
export const loadPreset = async (presetsDir: string, name: string): Promise<Preset> => {
  const presetDir = path.join(presetsDir, name)
  const [config, templates] = await Promise.all([
    readPresetConfig(presetDir),
    readPresetTemplates(presetDir),
  ])
  return { name, config, templates }
}
