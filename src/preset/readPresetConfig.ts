import path from 'node:path'
import { readFile } from 'node:fs/promises'

const PRESET_CONFIG_FILE = 'preset.json'

export type PresetConfig = {
  description: string
  outDir: string
}

export const readPresetConfig = async (presetDir: string): Promise<PresetConfig> => {
  const configFilePath = path.join(presetDir, PRESET_CONFIG_FILE)

  try {
    const config = await readFile(configFilePath, 'utf8')
    return JSON.parse(config) as PresetConfig
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new Error(`Preset config file ${PRESET_CONFIG_FILE} found: ${configFilePath}`)
    }
    throw error
  }
}
