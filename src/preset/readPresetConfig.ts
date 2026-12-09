import path from 'node:path'
import { readFile } from 'node:fs/promises'

const PRESET_CONFIG_FILE = 'preset.json'

export type PresetConfig = {
  description: string
  outDir: string
}

const isRecord = (input: unknown): input is Record<string, unknown> => {
  return typeof input === 'object' && input !== null && !Array.isArray(input)
}

function throwError(message: string): never {
  throw new Error(message)
}

/**
 * Reads the file's content with `utf8` encoding
 * @param configPath the path towards the file (including the file)
 * @returns the content as plain string
 */
const getConfigText = async (configPath: string): Promise<string> => {
  try {
    return await readFile(configPath, 'utf8')
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throwError(`Preset config file ${PRESET_CONFIG_FILE} not found: ${configPath}`)
    }
    throw error
  }
}

/**
 * Parses the config's content
 * @param configText the config content
 * @param configPath the path towards the config file (including the file)
 * @returns the config content as unknown
 */
const parseJson = (configText: string, configPath: string): unknown => {
  try {
    const config: unknown = JSON.parse(configText)
    return config
  } catch (error) {
    if (error instanceof SyntaxError) {
      const position = /position\s(\d+)/.exec(error.message)
      throwError(`preset.json has invalid JSON format at position ${position?.[1]} : ${configPath}`)
    }
    throw error
  }
}

/**
 * Validates the given config content
 * @param config the config content after is parsed
 * @param configPath the path towards the config file (including the file)
 * @returns the typed config object
 */
const toPresetConfig = (config: unknown, configPath: string): PresetConfig => {
  const msg = (msg: string) => `${msg}: ${configPath}`

  if (!isRecord(config)) {
    throwError(msg('preset.json is valid JSON but is not an object'))
  }

  if (typeof config.description !== 'string') {
    if (config.description === undefined) throwError(msg('Missing the property "description"'))
    else throwError(msg('Property "description" must be a string'))
  }

  if (typeof config.outDir !== 'string') {
    if (config.outDir === undefined) throwError(msg('Missing the property "outDir"'))
    else throwError(msg('Property "outDir" must be a string'))
  }

  return {
    description: config.description,
    outDir: config.outDir,
  }
}

export const readPresetConfig = async (presetDir: string): Promise<PresetConfig> => {
  const configFilePath = path.join(presetDir, PRESET_CONFIG_FILE)

  const configText = await getConfigText(configFilePath)
  const parsedConfig = parseJson(configText, configFilePath)
  const presetConfig = toPresetConfig(parsedConfig, configFilePath)

  return presetConfig
}
