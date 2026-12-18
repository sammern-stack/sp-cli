import path from 'node:path'
import { existsSync, statSync } from 'node:fs'

const LOCAL_PRESETS_FOLDER = 'sp-presets'

export type SelectedPresetsDir = {
  presetsDir: string
  source: 'built-in' | 'local'
}

const isDirectory = (dir: string): boolean => existsSync(dir) && statSync(dir).isDirectory()

export const choosePresetsDir = (
  projectRoot: string,
  builtInDir: string,
  presetName: string,
): SelectedPresetsDir => {
  const localPresetsDir = path.join(projectRoot, LOCAL_PRESETS_FOLDER)

  if (isDirectory(path.join(localPresetsDir, presetName))) {
    return { presetsDir: localPresetsDir, source: 'local' }
  }

  return { presetsDir: builtInDir, source: 'built-in' }
}
