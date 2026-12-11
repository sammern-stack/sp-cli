import { existsSync } from 'node:fs'
import path from 'node:path'
import type { RenderedFile } from '../generator/renderPreset.js'

export type PlanEntry = RenderedFile & { exists: boolean }

export const buildPlan = (projectRoot: string, files: RenderedFile[]): PlanEntry[] => {
  return files.map((file) => {
    const fullPath = path.join(projectRoot, file.path)
    return { ...file, path: fullPath, exists: existsSync(fullPath) }
  })
}
