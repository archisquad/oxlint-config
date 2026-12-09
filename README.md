# @bizwave/oxlint-config

Shared [oxlint](https://oxc.rs/docs/guide/usage/linter.html) config. Built-in rules only, type-aware
through [`tsrs`](https://oxc.rs/blog/2026-11-17-faster-type-aware-linting-with-tsrs), plus the 12
`quality/*` type-escape rules from `@nkzw/oxlint-config`. Every rule is `error`.

## Install

```sh
pnpm add -D @bizwave/oxlint-config oxlint@1.96.0 tsrs@7.1.0-rc.1
pnpm remove oxlint-tsgolint
```

`oxlint-tsgolint` must go in the same commit: oxlint picks the type-aware backend from
`node_modules`, and older `oxlint-tsgolint` versions crash on rules they don't know
(`panic: unknown rule`). Needs Node ≥ 22.18 for `oxlint.config.ts`.

## Use

Delete `.oxlintrc.json` and add `oxlint.config.ts`:

```ts
import { base, vitest } from '@bizwave/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [base],
  overrides: [vitest()],
  ignorePatterns: ['dist/**'],
})
```

| Export | Kind | Use for |
| --- | --- | --- |
| `base` | config | every repo: correctness, suspicious and perf categories, strict TypeScript, promise safety, type escapes, `typeAware` and `typeCheck` |
| `vue` | config | Vue frontends, after `base`: `vue` and `jsdoc` plugins, browser globals, `typeCheck` off (run `vue-tsc`) |
| `vitest(files?)` | override | Vitest tests; default files `**/*.{test,spec}.{ts,mts}` and `**/__tests__/**` |
| `playwright` | config | Playwright tests: allows `!` and `as` in tests and fixtures |
| `style` | config | opt-in house style: `sort-keys`, camelCase file names, explicit accessibility and boundary types |

Notes:

- `typeCheck` reports TypeScript errors for linted files. Generate types first (`wrangler types`,
  `astro sync`), or `Env` and `astro:*` modules show up as unknown.
- `options` (`typeAware`, `typeCheck`) only work in the repo's root config.
- Disable a rule on one line, with a reason:
  `// oxlint-disable-next-line <rule> -- 2026-12-07: <why>`. A disable comment that no longer
  suppresses anything fails the run.

## Develop

```sh
pnpm test          # build, then lint the consumers in test/consumers
pnpm test:update   # rewrite the --print-config snapshots after a deliberate change
pnpm fmt
```

`test/oxlint-config.test.ts.snapshot` holds the effective config of a backend, a backend with
Vitest and a Vue repo. Review its diff in every rule change and every Renovate bump.

Publish: bump `version`, push a `v*` tag; the `Publish` workflow runs the tests and publishes through
npm trusted publishing (GitHub OIDC), so no npm token is stored in the repo.
