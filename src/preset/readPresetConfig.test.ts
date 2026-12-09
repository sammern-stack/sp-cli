import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { readPresetConfig } from './readPresetConfig.js'

describe('readPresetConfig', () => {
  const presetsDir = fileURLToPath(new URL('../../test/fixtures/presets', import.meta.url))

  it('returns an object with the properties from a valid preset.json', async () => {
    const config = await readPresetConfig(path.join(presetsDir, 'valid'))
    expect(config).toEqual({
      description: "Test preset: a single module folder",
      outDir: "src/modules/{{name-kebab}}",
    })
  })

  it("rejects on a preset folder that doesn't have a preset.json", async () => {
    const unknownPresetDir = path.join(presetsDir, 'unknown')
    await expect(readPresetConfig(unknownPresetDir)).rejects.toThrow('preset.json not found')
  })
})
