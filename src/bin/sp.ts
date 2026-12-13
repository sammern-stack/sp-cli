#!/usr/bin/env node
import { fileURLToPath } from 'node:url'
import { run } from '../cli/run.js'

const presetsDir = fileURLToPath(new URL('../../presets', import.meta.url))

try {
  const spArgs = process.argv.slice(2)
  const result = await run(spArgs, { cwd: process.cwd(), presetsDir })
  console.log(result)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
