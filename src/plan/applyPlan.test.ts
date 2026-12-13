import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { tmpdir } from 'node:os'
import { existsSync } from 'node:fs'
import { rm, readFile, mkdtemp, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { applyPlan } from './applyPlan.js'
import type { PlanEntry } from './buildPlan.js'

describe('applyPlan', () => {
  let tempDir: string

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'project-'))
  })

  afterEach(async () => {
    await rm(tempDir, { recursive: true })
  })

  it('writes every file, creating missing folders', async () => {
    const listsDir = path.join(tempDir, 'src', 'modules', 'lists')
    const plan: PlanEntry[] = [
      {
        path: path.join(listsDir, 'lists.service.ts'),
        content: 'export const listsService = new ListsService()',
        relativePath: 'src/modules/lists/lists.service.ts',
        exists: false,
      },
      {
        path: path.join(listsDir, 'lists.controller.ts'),
        content: 'export const listsController = new ListsController()',
        relativePath: 'src/modules/lists/lists.controller.ts',
        exists: false,
      },
    ]
    await applyPlan(plan)
    expect(await readFile(path.join(listsDir, 'lists.service.ts'), 'utf8')).toBe(
      'export const listsService = new ListsService()',
    )
    expect(await readFile(path.join(listsDir, 'lists.controller.ts'), 'utf8')).toBe(
      'export const listsController = new ListsController()',
    )
  })

  it('writes nothing when a file already exists', async () => {
    const listsDir = path.join(tempDir, 'src', 'modules', 'lists')
    await mkdir(listsDir, { recursive: true })
    const original = 'export const listsService = new ListsService()'
    const serviceFile = path.join(listsDir, 'lists.service.ts')
    const controllerFile = path.join(listsDir, 'lists.controller.ts')
    await writeFile(serviceFile, original)
    const plan: PlanEntry[] = [
      {
        path: serviceFile,
        content: 'export const listsService = new Service()',
        relativePath: 'src/modules/lists/lists.service.ts',
        exists: true,
      },
      {
        path: controllerFile,
        content: 'export const listsController = new ListsController()',
        relativePath: 'src/modules/lists/lists.controller.ts',
        exists: false,
      },
    ]
    const error = await applyPlan(plan).catch((err: Error) => err)
    expect(error?.message).toBe(
      [
        'These files already exist:',
        'src/modules/lists/lists.service.ts',
        'Use --force to overwrite them.',
      ].join('\n'),
    )
    expect(await readFile(serviceFile, 'utf8')).toBe(original)
    expect(existsSync(controllerFile)).toBe(false)
  })

  it('overwrites existing files when the "force" option is provided', async () => {
    const listsDir = path.join(tempDir, 'src', 'modules', 'lists')
    await mkdir(listsDir, { recursive: true })
    const original = 'export const listsService = new ListsService()'
    const serviceFile = path.join(listsDir, 'lists.service.ts')
    const controllerFile = path.join(listsDir, 'lists.controller.ts')
    await writeFile(serviceFile, original)
    const plan: PlanEntry[] = [
      {
        path: serviceFile,
        content: 'export const listsService = new Service()',
        relativePath: 'src/modules/lists/lists.service.ts',
        exists: true,
      },
      {
        path: controllerFile,
        content: 'export const listsController = new ListsController()',
        relativePath: 'src/modules/lists/lists.controller.ts',
        exists: false,
      },
    ]
    await applyPlan(plan, { force: true })
    expect(await readFile(controllerFile, 'utf8')).toBe(
      'export const listsController = new ListsController()',
    )
    expect(await readFile(serviceFile, 'utf8')).toBe('export const listsService = new Service()')
  })
})
