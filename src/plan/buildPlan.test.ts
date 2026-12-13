import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { tmpdir } from 'node:os'
import { writeFile, mkdir, rm, mkdtemp } from 'node:fs/promises'
import path from 'node:path'
import { buildPlan } from './buildPlan.js'
import type { RenderedFile } from '../generator/renderPreset.js'
import { existsSync } from 'node:fs'

describe('buildPlan', () => {
  let tempDir: string

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'project-'))
  })

  afterEach(async () => {
    await rm(tempDir, { recursive: true })
  })

  it('makes each path absolute and marks which files already exist', async () => {
    const listsDir = path.join(tempDir, 'src', 'modules', 'lists')
    await mkdir(listsDir, { recursive: true })
    await writeFile(path.join(listsDir, 'lists.service.ts'), '')
    const originalListServicePath = 'src/modules/lists/lists.service.ts'
    const originalListControllerPath = 'src/modules/lists/lists.controller.ts'
    const files: RenderedFile[] = [
      {
        path: originalListServicePath,
        content: 'export const listsService = new ListsService()',
      },
      {
        path: originalListControllerPath,
        content: 'export const listsController = new ListsController()',
      },
    ]
    expect(buildPlan(tempDir, files)).toEqual([
      {
        path: path.join(listsDir, 'lists.service.ts'),
        content: 'export const listsService = new ListsService()',
        relativePath: originalListServicePath,
        exists: true,
      },
      {
        path: path.join(listsDir, 'lists.controller.ts'),
        content: 'export const listsController = new ListsController()',
        relativePath: originalListControllerPath,
        exists: false,
      },
    ])
  })

  it('does not create any folders', () => {
    const files: RenderedFile[] = [
      {
        path: 'src/modules/boards/boards.service.ts',
        content: 'export const boardsService = new boardsService()',
      },
    ]
    buildPlan(tempDir, files)
    expect(existsSync(path.join(tempDir, 'src', 'modules', 'boards'))).toBe(false)
  })
})
