import { deepStrictEqual } from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

const repoRoot = fileURLToPath(new URL('..', import.meta.url))
const oxlintBin = `${repoRoot}node_modules/.bin/oxlint`

type Consumer = 'backend' | 'backend-vitest' | 'vue'
type Finding = { filename: string; code: string }

const findingsByConsumer = new Map<Consumer, Finding[]>()

describe('effective config', () => {
  for (const consumer of ['backend', 'backend-vitest', 'vue'] as const) {
    it(`of a ${consumer} repo matches the snapshot`, (t) => {
      t.assert.snapshot(printConfig(consumer))
    })
  }
})

describe('base', () => {
  it('reports eslint:recommended rules that oxlint files outside correctness', () => {
    deepStrictEqual(ruleCodes('backend', 'src/eslint-recommended.ts'), [
      'eslint(no-case-declarations)',
      'eslint(no-empty)',
      'eslint(no-fallthrough)',
      'eslint(no-prototype-builtins)',
      'quality(no-object-parameters)',
    ])
  })

  it('reports unsafe promise handling', () => {
    deepStrictEqual(ruleCodes('backend', 'src/promise-safety.ts'), [
      'typescript(await-thenable)',
      'typescript(no-floating-promises)',
      'typescript(require-await)',
      'typescript(return-await)',
      'unicorn(no-unnecessary-await)',
    ])
  })

  it('reports throwing and rejecting non-errors', () => {
    deepStrictEqual(ruleCodes('backend', 'src/throw-reject.ts'), [
      'eslint(no-promise-executor-return)',
      'typescript(only-throw-error)',
      'typescript(prefer-promise-reject-errors)',
    ])
  })

  it('reports type escapes', () => {
    deepStrictEqual(ruleCodes('backend', 'src/type-escapes.ts'), [
      'quality(no-unsafe-dictionary-type)',
      'typescript(no-non-null-assertion)',
      'typescript(no-unsafe-assignment)',
      'typescript(no-unsafe-return)',
    ])
  })

  it('reports the cheap autofixable rules', () => {
    deepStrictEqual(ruleCodes('backend', 'src/cheap.ts'), [
      'eslint(eqeqeq)',
      'eslint(object-shorthand)',
      'quality(no-known-value-widening)',
      'unicorn(prefer-at)',
    ])
  })

  it('allows awaits in loops and middleware that returns only to short-circuit', () => {
    deepStrictEqual(ruleCodes('backend', 'src/bizwave-picks.ts'), [
      'eslint(no-var)',
      'import(no-mutable-exports)',
      'unicorn(prefer-node-protocol)',
    ])
  })

  it('leaves untyped values in plain JS files alone', () => {
    deepStrictEqual(ruleCodes('backend', 'src/plain.mjs'), [])
  })
})

describe('vitest', () => {
  it('reports test mistakes and allows mocks, casts and a message argument to expect', () => {
    deepStrictEqual(ruleCodes('backend-vitest', 'src/sum.test.ts'), [
      'vitest(consistent-test-it)',
      'vitest(no-focused-tests)',
      'vitest(require-mock-type-parameters)',
    ])
  })
})

describe('vue', () => {
  it('reports legacy DOM APIs', () => {
    deepStrictEqual(ruleCodes('vue', 'src/dom.ts'), [
      'unicorn(prefer-dom-node-append)',
      'unicorn(prefer-dom-node-text-content)',
    ])
  })
})

function printConfig(consumer: Consumer): unknown {
  const output = runOxlint(consumer, ['--print-config'])
  const normalized = output
    .replaceAll(repoRoot, '<root>/')
    .replaceAll(/file:\/\/<root>\/node_modules\/\.pnpm\/[^/]+\/node_modules\//g, 'file://<root>/node_modules/')
  return JSON.parse(normalized)
}

function ruleCodes(consumer: Consumer, filename: string): string[] {
  const findings = lintOnce(consumer).filter((finding) => finding.filename === filename)
  return [...new Set(findings.map((finding) => finding.code))].toSorted()
}

function lintOnce(consumer: Consumer): Finding[] {
  const cached = findingsByConsumer.get(consumer)
  if (cached) return cached

  const report = JSON.parse(runOxlint(consumer, ['--format', 'json'])) as { diagnostics: Finding[] }
  findingsByConsumer.set(consumer, report.diagnostics)
  return report.diagnostics
}

function runOxlint(consumer: Consumer, args: string[]): string {
  const cwd = fileURLToPath(new URL(`consumers/${consumer}/`, import.meta.url))
  const result = spawnSync(oxlintBin, args, { cwd, encoding: 'utf8' })
  if (result.stdout === '') throw new Error(`oxlint failed in ${consumer}:\n${result.stderr}`)
  return result.stdout
}
