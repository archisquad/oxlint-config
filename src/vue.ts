import { defineConfig } from 'oxlint'

import { enable } from './enable.ts'

const vueRules = [
  'component-definition-name-casing',
  'no-arrow-functions-in-watch',
  'no-async-in-computed-properties',
  'no-computed-properties-in-data',
  'no-deprecated-data-object-declaration',
  'no-deprecated-delete-set',
  'no-deprecated-destroyed-lifecycle',
  'no-deprecated-events-api',
  'no-deprecated-model-definition',
  'no-deprecated-props-default-this',
  'no-deprecated-vue-config-keycodes',
  'no-dupe-keys',
  'no-export-in-script-setup',
  'no-expose-after-await',
  'no-lifecycle-after-await',
  'no-multiple-slot-args',
  'no-required-prop-with-default',
  'no-reserved-component-names',
  'no-reserved-keys',
  'no-reserved-props',
  'no-shared-component-data',
  'no-side-effects-in-computed-properties',
  'no-watch-after-await',
  'prefer-import-from-vue',
  'prop-name-casing',
  'require-default-prop',
  'require-prop-type-constructor',
  'require-prop-types',
  'require-render-return',
  'require-slots-as-functions',
  'return-in-computed-property',
  'return-in-emits-validator',
  'valid-define-emits',
  'valid-define-options',
  'valid-define-props',
  'valid-next-tick',
]

const jsdocRules = [
  'check-access',
  'check-property-names',
  'empty-tags',
  'implements-on-classes',
  'no-defaults',
  'require-param-name',
  'require-property',
  'require-property-description',
  'require-property-name',
  'require-returns-description',
]

export const vue = defineConfig({
  plugins: ['vue', 'jsdoc'],
  // tsrs can't resolve `.vue` imports; vue-tsc checks types in Vue projects
  options: { typeCheck: false },
  rules: {
    ...enable('vue/', vueRules),
    ...enable('jsdoc/', jsdocRules),
    'unicorn/prefer-dom-node-append': 'error',
    'unicorn/prefer-dom-node-text-content': 'error',
  },
  // `env` at the top level is not inherited through `extends`; inside an override it is
  overrides: [
    { files: ['**/*'], env: { browser: true } },
    { files: ['server/**'], env: { browser: false, node: true } },
  ],
})
