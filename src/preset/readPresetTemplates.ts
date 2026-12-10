import type { Dirent } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

export type PresetTemplate = {
  fileName: string
  content: string
}

const TEMPLATE_EXT = '.tpl'

const isTemplateFile = (entry: Dirent<string>): boolean =>
  entry.isFile() && entry.name.endsWith(TEMPLATE_EXT)

const filterAndSortTemplateFiles = (entries: Dirent<string>[]): string[] =>
  entries
    .filter(isTemplateFile)
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b))

const readTemplate = async (presetDir: string, file: string): Promise<PresetTemplate> => ({
  fileName: file.slice(0, -TEMPLATE_EXT.length),
  content: await readFile(path.join(presetDir, file), 'utf8'),
})

/**
 * Reads the `.tpl` files directly inside a preset folder, sorted by name.
 * Removes `.tpl` from each file name and keeps placeholders as they are.
 * Ignores subfolders and files without the `.tpl` extension.
 * @throws if the folder has no template files
 */
export const readPresetTemplates = async (presetDir: string): Promise<PresetTemplate[]> => {
  const entries = await readdir(presetDir, { withFileTypes: true })
  const files = filterAndSortTemplateFiles(entries)

  if (files.length === 0) {
    throw new Error(`The preset "${path.basename(presetDir)}" has no template files to read`)
  }

  return Promise.all(files.map((file) => readTemplate(presetDir, file)))
}
