import path from 'node:path'
import { existsSync } from 'node:fs'

/**
 * Finds the nearest folder containing a `package.json`, starting at `startDir` and going up.
 * @throws if no `package.json` is found up to the top of the disk
 */
export const findProjectRoot = (startDir: string): string => {
  let current = startDir

  while (!existsSync(path.join(current, 'package.json'))) {
    const parent = path.dirname(current)
    if (parent === current) throw new Error(`No package.json found starting from ${startDir}`)
    current = parent
  }

  return current
}
