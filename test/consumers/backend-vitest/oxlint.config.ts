import { base, vitest } from '@bizwave/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({ extends: [base], overrides: [vitest()] })
