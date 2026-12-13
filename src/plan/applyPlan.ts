import { mkdir, writeFile } from 'node:fs/promises'
import type { PlanEntry } from './buildPlan.js'
import path from 'node:path'

export type PlanOptions = {
  force?: boolean
}

const writeEntry = async (entry: PlanEntry): Promise<void> => {
  await mkdir(path.dirname(entry.path), { recursive: true })
  await writeFile(entry.path, entry.content)
}

/**
 * Writes every entry of the plan, creating missing folders.
 * All or nothing: if any file exists and `force` is off, nothing is written.
 * @throws if files already exist and `force` is off, listing their paths
 */
export const applyPlan = async (
  plan: PlanEntry[],
  { force = false }: PlanOptions = {},
): Promise<void> => {
  if (!force) {
    const existingPaths = plan.filter((entry) => entry.exists).map((entry) => entry.relativePath)
    if (existingPaths.length > 0) {
      throw new Error(
        `These files already exist:\n${existingPaths.join('\n')}\nUse --force to overwrite them.`,
      )
    }
  }

  await Promise.all(plan.map(writeEntry))
}
