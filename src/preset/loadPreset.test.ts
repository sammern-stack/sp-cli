import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { loadPreset } from './loadPreset.js'

describe('loadPreset', () => {
  const fixturesDir = fileURLToPath(new URL('../../test/fixtures/presets', import.meta.url))

  it('returns from a valid preset folder its name, config and templates', async () => {
    const presetsDir = path.join(fixturesDir, 'valid')
    const preset = await loadPreset(presetsDir, 'with-templates')
    expect(preset).toEqual({
      name: 'with-templates',
      config: {
        description: 'Test preset: a single module folder',
        outDir: 'src/modules/{{name-kebab}}',
      },
      templates: [
        {
          fileName: '{{name}}.controller.ts',
          content: 'export const {{name}}Controller = () => {}\n',
        },
        {
          fileName: '{{name}}.service.ts',
          content: 'export const {{name}}Service = () => {}\n',
        },
      ],
    })
  })

  it('rejects with a clear message from a preset folder with no templates', async () => {
    const presetsDir = path.join(fixturesDir, 'invalid')
    await expect(loadPreset(presetsDir, 'no-templates')).rejects.toThrow('no template files')
  })
})
