import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { tmpdir } from 'node:os'
import { writeFile, readFile, rm, mkdtemp, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { run } from './run.js'

describe('run', () => {
  let tempDir: string

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'project-'))
    await writeFile(path.join(tempDir, 'package.json'), '')
  })

  afterEach(async () => {
    await rm(tempDir, { recursive: true })
  })

  const presetsDir = fileURLToPath(new URL('../../test/fixtures/presets/valid', import.meta.url))

  const runPreset = async (preset: string, dryRun: boolean = false): Promise<string> => {
    const args = ['make', preset, 'user-profile']
    return await run(!dryRun ? args : [...args, '--dry-run'], { cwd: tempDir, presetsDir })
  }

  it('writes the template files from the preset directory', async () => {
    await runPreset('with-templates')
    const controllerFile = await readFile(
      path.join(tempDir, 'src', 'modules', 'user-profile', 'userProfile.controller.ts'),
      'utf8',
    )
    expect(controllerFile).toBe('export const userProfileController = () => {}\n')
  })

  it('with --dry-run prints the files without writing them', async () => {
    const filesToCreate = await runPreset('with-templates', true)
    expect(filesToCreate).toBe(
      [
        'Preset: with-templates (built-in)',
        'Would create:',
        'src/modules/user-profile/userProfile.controller.ts',
        'src/modules/user-profile/userProfile.service.ts',
      ].join('\n'),
    )
    expect(existsSync(path.join(tempDir, 'src', 'modules'))).toBe(false)
  })

  it("uses the project's local preset when sp-presets has one", async () => {
    const localPresetDir = path.join(tempDir, 'sp-presets', 'with-templates')
    await mkdir(localPresetDir, { recursive: true })
    await writeFile(
      path.join(localPresetDir, 'preset.json'),
      `{
  "description": "local preset",
  "outDir": "src/modules/{{name-kebab}}"
}`,
    )
    await writeFile(
      path.join(localPresetDir, '{{name}}.constants.ts.tpl'),
      'export const {{NAME}} = 1',
    )

    const filesToCreate = await runPreset('with-templates', true)
    expect(filesToCreate).toBe(
      [
        'Preset: with-templates (local)',
        'Would create:',
        'src/modules/user-profile/userProfile.constants.ts',
      ].join('\n'),
    )
    expect(existsSync(path.join(tempDir, 'src', 'modules'))).toBe(false)
  })

  it('refuses to overwrite files from an earlier run', async () => {
    await runPreset('with-templates')
    await expect(runPreset('with-templates')).rejects.toThrow('already exist')
  })

  it('prints the rendered next steps after a real run', async () => {
    const result = await runPreset('with-next-steps')
    expect(result).toBe(
      [
        'Preset: with-next-steps (built-in)',
        'Created:',
        'src/modules/user-profile/user-profile.routes.ts',
        'Next steps:',
        "- Register the router in src/routes/index.ts: router.use('/user-profiles', createUserProfileRouter(...))",
        '- Add the new routes to the OpenAPI docs',
      ].join('\n'),
    )
  })

  it('leaves out the next steps on a dry run', async () => {
    const result = await runPreset('with-next-steps', true)
    expect(result).toBe(
      [
        'Preset: with-next-steps (built-in)',
        'Would create:',
        'src/modules/user-profile/user-profile.routes.ts',
      ].join('\n'),
    )
  })

  it('ends with the file list when the preset has no next steps', async () => {
    const result = await runPreset('with-templates')
    expect(result).toBe(
      [
        'Preset: with-templates (built-in)',
        'Created:',
        'src/modules/user-profile/userProfile.controller.ts',
        'src/modules/user-profile/userProfile.service.ts',
      ].join('\n'),
    )
  })
})
