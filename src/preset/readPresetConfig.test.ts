import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { readPresetConfig } from './readPresetConfig.js'

describe('readPresetConfig', () => {
  const presetsDir = fileURLToPath(new URL('../test/fixtures/presets', import.meta.url))

  it('returns an object with the properties from a valid preset.json', async () => {
    const validPresetDir = path.join(presetsDir, 'valid')
    expect(await readPresetConfig(validPresetDir)).toEqual({
      description: "this preset's description",
      outDir: 'valid',
    })
  })

  it("rejects on a preset folder that doesn't exist", async () => {
    const unknownPresetDir = path.join(presetsDir, 'unknown')
    await expect(readPresetConfig(unknownPresetDir)).rejects.toThrow(/unknown/)
  })
})
