import { defineConfig } from 'oxlint'

export const style = defineConfig({
  rules: {
    'sort-keys': ['error', 'asc', { caseSensitive: false, allowLineSeparatedGroups: true }],
    'unicorn/filename-case': [
      'error',
      {
        cases: { camelCase: true, pascalCase: true },
        ignore: ['^(README|LICENSE|CHANGELOG)\\.md$', '.*\\.config\\.(js|cjs|mjs|ts)$'],
      },
    ],
    'typescript/explicit-member-accessibility': 'error',
    'typescript/explicit-module-boundary-types': 'error',
    'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
    'no-use-before-define': 'error',
  },
})
