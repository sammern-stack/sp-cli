import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import path from 'node:path'
import { tmpdir } from 'node:os'
import { rm, mkdir, mkdtemp, writeFile } from 'node:fs/promises'
import { choosePresetsDir } from './choosePresetsDir.js'
import { fileURLToPath } from 'node:url'

describe('choosePresetsDir', () => {
  const builtInPresetsDir = fileURLToPath(new URL('../../presets', import.meta.url))
  let tempDir: string

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'project-'))
    await writeFile(path.join(tempDir, 'package.json'), '')
  })

  afterEach(async () => {
    await rm(tempDir, { recursive: true })
  })

  it('selects the built-in presets when the project has no sp-presets folder', () => {
    expect(choosePresetsDir(tempDir, builtInPresetsDir, 'module')).toEqual({
      presetsDir: builtInPresetsDir,
      source: 'built-in',
    })
  })

  it('selects sp-presets when it contains the requested preset', async () => {
    const localPresetsDir = path.join(tempDir, 'sp-presets', 'module')
    await mkdir(localPresetsDir, { recursive: true })

    expect(choosePresetsDir(tempDir, builtInPresetsDir, 'module')).toEqual({
      presetsDir: path.join(tempDir, 'sp-presets'),
      source: 'local',
    })
  })

  it('selects the built-in presets when sp-presets lacks the requested preset', async () => {
    const localPresetsDir = path.join(tempDir, 'sp-presets')
    await mkdir(localPresetsDir, { recursive: true })

    expect(choosePresetsDir(tempDir, builtInPresetsDir, 'module')).toEqual({
      presetsDir: builtInPresetsDir,
      source: 'built-in',
    })
  })
})
