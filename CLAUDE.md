# Roedy Webmail

Email for Roedy Hub: an app behind the hub's gateway and central sign-in, on Stalwart over JMAP. Mail comes first,
Calendar and Contacts later in the same app. Backend: Rust in `crates/server`, binary `roedy-webmail`. Web app:
Svelte 5 / SvelteKit SPA in `apps/web`, under the base path `/webmail`. Toolchain: Node 26, pnpm 12, Rust stable.
Structure, tooling and conventions follow the hub (`roedylabs/hub`).

## Fixed boundaries

- The hub's app contract is binding: `docs/app-contract.md` in `roedylabs/hub`. Users, sign-in, sessions and roles come
  only from the hub; Webmail has none of its own.
- Email accounts are connected with OAuth at Stalwart. Webmail never sees the password of an email account; client
  secrets and refresh tokens stay encrypted on the server and never reach the browser or a log.
- The server stores no email. The web app talks JMAP to Stalwart directly.
- What several Roedy apps need is built in the hub (its packages), not here.

## Commands

- Sandboxed shell with read-only home: `. scripts/dev/sandbox-env.sh` in the same shell call before pnpm/cargo.
- Run: `pnpm install`, `pnpm dev` (<http://localhost:5174/webmail>; 5173 belongs to the hub), `cargo run -- --version`.
- Checks (all must pass before a PR): `pnpm lint`, `pnpm check`, `pnpm test`, `pnpm build`,
  `cargo fmt --all -- --check`, `cargo clippy --workspace --all-targets -- -D warnings`, `cargo test --workspace`.
- Single tests: `pnpm --filter @roedy/webmail-web exec vitest run <file>`, `cargo test -p roedy-webmail-server <filter>`.
- `just check` (`pnpm exec just …` without just).

## Conventions (details in CONTRIBUTING.md)

- English everywhere; German only in translation files.
- Web: imports with file extension; keyboard and screen-reader accessible, light and dark theme.
- Stay lightweight; justify new dependencies.
- Code may be taken from Roedy Hub and Roedy Mail (same project and licence) with a note of origin; never from other
  projects.
- Plans and work notes stay outside the repository: do not add planning documents, and do not cite plan items or
  their numbers in code, docs, commits or PRs.

## Git

- Never push to `main`; work on a short-lived branch and open a PR. The maintainer squash-merges; never merge yourself.
- Never create, push to or publish a GitHub repository, issue or release without asking. Issues only as drafts.
- Conventional Commits for commits and PR titles: `<type>(<scope>): <description>`, lowercase, no trailing period.
  Types: feat fix perf refactor docs test build ci chore style revert.
  Scopes: server web jmap oauth ui contract ci deploy docs deps repo release.
  The PR title becomes the commit and the changelog entry.
- No real names, domains or email addresses in commits, docs, tests or fixtures. Use `example.com`, `*.example`,
  `*.test`, `*.invalid`; commit identities use GitHub noreply addresses.
