import type { OxlintOverride } from 'oxlint'

const defaultTestFiles = ['**/*.{test,spec}.{ts,mts}', '**/__tests__/**/*.{ts,mts}']

export function vitest(files: string[] = defaultTestFiles): OxlintOverride {
  return {
    files,
    plugins: ['vitest'],
    rules: {
      'vitest/consistent-test-it': 'error',
      'vitest/expect-expect': 'error',
      'vitest/max-expects': ['error', { max: 10 }],
      'vitest/max-nested-describe': ['error', { max: 5 }],
      'vitest/no-commented-out-tests': 'error',
      'vitest/no-conditional-expect': 'error',
      'vitest/no-disabled-tests': 'error',
      'vitest/no-duplicate-hooks': 'error',
      'vitest/no-focused-tests': 'error',
      'vitest/no-identical-title': 'error',
      'vitest/no-import-node-test': 'error',
      'vitest/no-standalone-expect': 'error',
      'vitest/no-test-return-statement': 'error',
      'vitest/require-awaited-expect-poll': 'error',
      'vitest/require-local-test-context-for-concurrent-snapshots': 'error',
      'vitest/valid-describe-callback': 'error',
      'vitest/valid-title': 'error',
      // `expect(value, message)` is Vitest's custom-message form
      'vitest/valid-expect': ['error', { maxArgs: 2 }],
      // mocks and fixtures need type escapes
      'typescript/no-non-null-assertion': 'off',
      'typescript/no-unsafe-argument': 'off',
      'typescript/no-unsafe-assignment': 'off',
      'typescript/no-unsafe-member-access': 'off',
      'typescript/no-unsafe-type-assertion': 'off',
      // `expect(mock.method)` passes vi.fn() mocks, which never rely on `this`
      'typescript/unbound-method': 'off',
    },
  }
}
