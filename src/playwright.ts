import { defineConfig } from 'oxlint'

// Playwright has no built-in oxlint rules; `.only` is blocked by `forbidOnly` in playwright.config.ts.
export const playwright = defineConfig({
  overrides: [
    {
      files: ['**/*.{test,spec}.ts', '**/fixtures.ts', '**/*.setup.ts'],
      rules: {
        'typescript/no-non-null-assertion': 'off',
        'typescript/no-unsafe-type-assertion': 'off',
      },
    },
  ],
})
