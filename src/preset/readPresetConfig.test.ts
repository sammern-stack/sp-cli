import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { readPresetConfig } from './readPresetConfig.js'

describe('readPresetConfig', () => {
  const presetsDir = fileURLToPath(new URL('../../test/fixtures/presets', import.meta.url))

  it('returns an object with the properties from a valid preset.json', async () => {
    const config = await readPresetConfig(path.join(presetsDir, 'valid'))
    expect(config).toEqual({
      description: 'Test preset: a single module folder',
      outDir: 'src/modules/{{name-kebab}}',
    })
  })

  it("rejects on a preset folder that doesn't have a preset.json", async () => {
    const unknownPresetDir = path.join(presetsDir, 'unknown')
    await expect(readPresetConfig(unknownPresetDir)).rejects.toThrow('preset.json not found')
  })

  it('rejects with a clear message when the preset.json has invalid JSON format', async () => {
    const invalidJsonPresetDir = path.join(presetsDir, 'invalid', 'invalid-json')
    await expect(readPresetConfig(invalidJsonPresetDir)).rejects.toThrow('preset.json has invalid JSON format')
  })

  const invalidPresetDirs = [
    ['missing-description', 'Missing the property "description"'],
    ['missing-outDir', 'Missing the property "outDir"'],
    ['not-object', 'preset.json is valid JSON but is not an object'],
    ['wrong-outDir-type', 'Property "outDir" must be a string'],
  ]

  it.each(invalidPresetDirs)(
    'rejects when preset.json contains invalid vaules or missing properties or isnt an object', 
    async (invalidPresetDir, rejectionMessage) => {
      const invalidPresetPath = path.join(presetsDir, 'invalid', invalidPresetDir)
      await expect(readPresetConfig(invalidPresetPath)).rejects.toThrow(rejectionMessage)
    }
  )
})
