import path from 'node:path'
import { render } from './render.js'
import type { Preset } from '../preset/loadPreset.js'
import type { Names } from './names.js'

export type RenderedFile = {
  path: string
  content: string
}

/**
 * Fills in the placeholders of a preset's file paths and contents, without writing anything.
 * Each path is relative to the project root.
 * @throws if the preset contains an unknown placeholder
 */
export const renderPreset = (preset: Preset, names: Names): RenderedFile[] => {
  const renderedDir = render(preset.config.outDir, names)
  return preset.templates.map((template) => ({
    path: path.join(renderedDir, render(template.fileName, names)),
    content: render(template.content, names),
  }))
}
