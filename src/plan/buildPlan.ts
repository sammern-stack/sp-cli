import { existsSync } from 'node:fs'
import path from 'node:path'
import type { RenderedFile } from '../generator/renderPreset.js'

export type PlanEntry = RenderedFile & {
  relativePath: string
  exists: boolean
}

export const buildPlan = (projectRoot: string, files: RenderedFile[]): PlanEntry[] => {
  return files.map((file) => {
    const fullPath = path.join(projectRoot, file.path)
    return { ...file, path: fullPath, relativePath: file.path, exists: existsSync(fullPath) }
  })
}
