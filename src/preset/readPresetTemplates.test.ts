import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { readPresetTemplates } from './readPresetTemplates.js'

describe('readPresetTemplate', () => {
  const presetsDir = fileURLToPath(new URL('../../test/fixtures/presets', import.meta.url))

  it('returns the template files in a sorted array with their content', async () => {
    const presetDir = path.join(presetsDir, 'valid', 'with-templates')
    const templates = await readPresetTemplates(presetDir)
    expect(templates).toEqual([
      {
        fileName: '{{name}}.controller.ts',
        content: 'export const {{name}}Controller = () => {}\n',
      },
      {
        fileName: '{{name}}.service.ts',
        content: 'export const {{name}}Service = () => {}\n',
      },
    ])
  })

  it('ignores extra files that are not template files', async () => {
    const presetDir = path.join(presetsDir, 'valid', 'extra-files')
    const templates = await readPresetTemplates(presetDir)
    expect(templates).toEqual([
      {
        fileName: '{{name}}.service.ts',
        content: 'export const {{name}}Service = () => {}\n',
      },
    ])
  })

  it('rejects a preset that does not contain any template files', async () => {
    const presetDir = path.join(presetsDir, 'invalid', 'no-templates')
    await expect(readPresetTemplates(presetDir)).rejects.toThrow(
      'The preset "no-templates" has no template files to read',
    )
  })
})
