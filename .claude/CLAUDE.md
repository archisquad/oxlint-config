<!-- setup-ai:check-docs -->
## Building plans, specs, ADRs

- When a plan, spec or ADR depends on how a framework, library, API or tool behaves,
  confirm that behavior in its official documentation (context7 or a web search) —
  training data may predate the version in use

## Doubts during implementation

- Before relying on a library/framework API whose current signature or behavior you
  haven't confirmed, check it via context7 or a web search
<!-- /setup-ai:check-docs -->

<!-- setup-ai:comments -->
## Comments

Write a comment only when it carries a *why* the code cannot show. When unsure, leave it out.
<!-- /setup-ai:comments -->

<!-- setup-ai:readability -->
## Readability

Code is read far more often than it is written, so write it to be read:

- Small functions with one task each, public entry point first and helpers below in call
  order; guard clauses over nesting; blank lines between logical blocks.
- Names say intent and role, not mechanism or type; name complex expressions and magic
  literals.
<!-- /setup-ai:readability -->

<!-- setup-ai:language -->
## Language

- Conversation: mirror the user's language
- Code and comments in English; commit and PR language follow the project's rules,
  English when it sets none
<!-- /setup-ai:language -->

<!-- setup-ai:scope-discipline -->
## Scope discipline

- Don't add unrequested scripts, guards, locks, or subagent definitions to the codebase
  or config
- Don't bump versions (packages, charts, API versions) unless explicitly asked
- Before writing a utility/primitive, check for an existing library or in-repo
  helper and use it (e.g. uuid v5 over a hand-rolled deterministic id)
<!-- /setup-ai:scope-discipline -->

<!-- setup-ai:commits -->
## Commits & working files

- Commits are surgical: one logical change per commit; use `git commit --fixup`
  when amending earlier commits on the branch
- NEVER commit working files (PLAN.md, scratch notes, eval residue); delete them
  before finishing
<!-- /setup-ai:commits -->

<!-- setup-ai:tests -->
## Tests

A test's name states the behaviour it guards; its body shows setup, action and
assertions, with plumbing in helpers and data from factories.

Decide what to test from the production code before writing a test:

- Domain logic and algorithms get thorough unit tests; controllers a few integration tests
  along the longest happy path; trivial code none; logic tangled with I/O a proposal to
  split it first.
- In-process collaborators stay real. The app's own database runs for real on the
  production engine, never SQLite or an in-memory fake in its place; mock only what other systems
  observe (email, message bus, third-party APIs), at the edge, through an adapter you own.
- Assert what the code produces, never the steps it took; stubs feed data in and are never
  asserted.
- When only writing tests, leave production code and dependencies alone: a test that
  matches the expected behaviour and fails has found a bug to report, not a test to bend.
<!-- /setup-ai:tests -->

<!-- setup-ai:plan-first -->
## Plan first

- For non-trivial work the user asks for (new feature, refactor, multi-file change),
  present a plan for their approval before implementing — prefer plan mode. A task
  handed over by a skill or delegating agent is already the approved plan.
- Trivial fixes (typo, one-liner, obvious bug): just do it
<!-- /setup-ai:plan-first -->
