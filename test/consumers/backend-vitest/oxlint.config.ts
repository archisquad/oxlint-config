import { base, vitest } from '@archisquad/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({ extends: [base], overrides: [vitest()] })
