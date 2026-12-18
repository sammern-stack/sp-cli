import path from 'node:path'
import { readFile } from 'node:fs/promises'

const PRESET_CONFIG_FILE = 'preset.json'

export type PresetConfig = {
  description: string
  outDir: string
  nextSteps: string[]
}

const isRecord = (input: unknown): input is Record<string, unknown> => {
  return typeof input === 'object' && input !== null && !Array.isArray(input)
}

const readConfigText = async (configPath: string): Promise<string> => {
  try {
    return await readFile(configPath, 'utf8')
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new Error(`Preset config file ${PRESET_CONFIG_FILE} not found: ${configPath}`)
    }
    throw error
  }
}

const parseJson = (configText: string, configPath: string): unknown => {
  try {
    return JSON.parse(configText)
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(
        `${PRESET_CONFIG_FILE} has invalid JSON format (${error.message}): ${configPath}`,
        { cause: error },
      )
    }
    throw error
  }
}

const readStringField = (
  config: Record<string, unknown>,
  field: keyof PresetConfig,
  configPath: string,
): string => {
  const value = config[field]

  if (value === undefined) {
    throw new Error(`Missing the property "${field}": ${configPath}`)
  }
  if (typeof value !== 'string') {
    throw new Error(`Property "${field}" must be a string: ${configPath}`)
  }

  return value
}

const readStringArrayField = (
  config: Record<string, unknown>,
  field: keyof PresetConfig,
  configPath: string,
): string[] => {
  const value = config[field]

  if (value === undefined) return []
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) {
    throw new Error(`Property "${field}" must be an array of strings: ${configPath}`)
  }

  return value
}

const toPresetConfig = (config: unknown, configPath: string): PresetConfig => {
  const formatMessage = (text: string) => `${text}: ${configPath}`

  if (!isRecord(config)) {
    throw new Error(formatMessage(`${PRESET_CONFIG_FILE} is valid JSON but is not an object`))
  }

  return {
    description: readStringField(config, 'description', configPath),
    outDir: readStringField(config, 'outDir', configPath),
    nextSteps: readStringArrayField(config, 'nextSteps', configPath),
  }
}

/**
 * Reads `preset.json` from a preset folder and validates its shape.
 *
 * Throws (with the file path in the message) when the file is missing, is not valid JSON,
 * has a missing or non-string `description` / `outDir`, or a `nextSteps` that isn't a string array.
 */
export const readPresetConfig = async (presetDir: string): Promise<PresetConfig> => {
  const configFilePath = path.join(presetDir, PRESET_CONFIG_FILE)

  const configText = await readConfigText(configFilePath)
  const parsedConfig = parseJson(configText, configFilePath)
  const presetConfig = toPresetConfig(parsedConfig, configFilePath)

  return presetConfig
}
