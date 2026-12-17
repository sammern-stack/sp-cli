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

  it('writes the template files from the preset directory', async () => {
    await run(['make', 'with-templates', 'user-profile'], { cwd: tempDir, presetsDir })
    const controllerFile = await readFile(
      path.join(tempDir, 'src', 'modules', 'user-profile', 'userProfile.controller.ts'),
      'utf8',
    )
    expect(controllerFile).toBe('export const userProfileController = () => {}\n')
  })

  it('with --dry-run prints the files without writing them', async () => {
    const filesToCreate = await run(['make', 'with-templates', 'user-profile', '--dry-run'], {
      cwd: tempDir,
      presetsDir,
    })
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

    const filesToCreate = await run(['make', 'with-templates', 'user-profile', '--dry-run'], {
      cwd: tempDir,
      presetsDir,
    })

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
    const args = ['make', 'with-templates', 'user-profile']
    await run(args, { cwd: tempDir, presetsDir })
    await expect(run(args, { cwd: tempDir, presetsDir })).rejects.toThrow('already exist')
  })
})
