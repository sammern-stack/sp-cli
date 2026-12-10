import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { readPresetConfig } from './readPresetConfig.js'

describe('readPresetConfig', () => {
  const presetsDir = fileURLToPath(new URL('../../test/fixtures/presets', import.meta.url))

  it('returns an object with the properties from a valid preset.json', async () => {
    const config = await readPresetConfig(path.join(presetsDir, 'valid', 'with-templates'))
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
    await expect(readPresetConfig(invalidJsonPresetDir)).rejects.toThrow(
      'preset.json has invalid JSON format',
    )
  })

  const invalidPresetDirs = [
    ['missing-description', 'Missing the property "description"'],
    ['missing-outDir', 'Missing the property "outDir"'],
    ['not-an-object', 'is valid JSON but is not an object'],
    ['wrong-description-type', 'Property "description" must be a string'],
    ['wrong-out-dir-type', 'Property "outDir" must be a string'],
  ]

  it.each(invalidPresetDirs)('rejects the %s preset', async (fixture, rejectionMessage) => {
    const presetPath = path.join(presetsDir, 'invalid', fixture)
    await expect(readPresetConfig(presetPath)).rejects.toThrow(rejectionMessage)
  })
})
