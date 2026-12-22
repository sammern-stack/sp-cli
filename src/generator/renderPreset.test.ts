import { describe, it, expect } from 'vitest'
import { renderPreset } from './renderPreset.js'
import { toNames } from './names.js'
import type { Preset } from '../preset/loadPreset.js'

describe('renderPreset', () => {
  const testPreset: Preset = {
    name: 'test-preset',
    config: {
      description: 'Test preset: render preset',
      outDir: 'src/modules/{{name-kebab}}',
      nextSteps: ['register route at src/routes/index.ts'],
    },
    templates: [
      {
        fileName: '{{name}}.service.ts',
        content: 'export const {{name}}Service = new {{Name}}Service()',
      },
      {
        fileName: '{{name}}.controller.ts',
        content: 'export const {{name}}Controller = new {{Name}}Controller()',
      },
    ],
  }

  it("returns each file path by combining outDir and the file's name", () => {
    const files = renderPreset(testPreset, toNames('user-profile'))
    expect(files.map((file) => file.path)).toEqual([
      'src/modules/user-profile/userProfile.service.ts',
      'src/modules/user-profile/userProfile.controller.ts',
    ])
  })

  it('returns each file content with all placeholders replaced', () => {
    const files = renderPreset(testPreset, toNames('user-profile'))
    expect(files.map((file) => file.content)).toEqual([
      'export const userProfileService = new UserProfileService()',
      'export const userProfileController = new UserProfileController()',
    ])
  })
})
