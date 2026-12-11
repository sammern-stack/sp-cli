import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { tmpdir } from 'node:os'
import { mkdtemp, rm, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { findProjectRoot } from './findProjectRoot.js'

describe('findProjectRoot', () => {
  let tempDir: string

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'project-'))
  })

  afterEach(async () => {
    await rm(tempDir, { recursive: true })
  })

  it('returns the start folder when it has a package.json', async () => {
    await writeFile(path.join(tempDir, 'package.json'), '')
    expect(findProjectRoot(tempDir)).toBe(tempDir)
  })

  it('goes up to the nearest folder with a package.json', async () => {
    await writeFile(path.join(tempDir, 'package.json'), '')
    const serverRoot = path.join(tempDir, 'server')
    await mkdir(path.join(serverRoot, 'src', 'modules'), { recursive: true })
    await writeFile(path.join(serverRoot, 'package.json'), '')
    expect(findProjectRoot(path.join(serverRoot, 'src', 'modules'))).toBe(serverRoot)
  })

  it('throws when no folder has a package.json', () => {
    expect(() => findProjectRoot(tempDir)).toThrow('No package.json found')
  })
})
