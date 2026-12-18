# Contributing to Roedy Webmail

Thanks for your interest in Roedy Webmail! The project has just started, so please open an issue before you invest time in a change.

- **Bugs and feature requests:** [issues](https://github.com/roedylabs/webmail/issues/new/choose)
- **Security vulnerabilities:** never in public, see [SECURITY.md](SECURITY.md)

Roedy Webmail runs only behind [Roedy Hub](https://github.com/roedylabs/hub) and implements its [app contract](https://github.com/roedylabs/hub/blob/main/docs/app-contract.md). Changes to the contract, and anything several Roedy apps need, belong in the hub.

## Development setup

**Requirements:** Node 26, pnpm 12 and Rust stable. The easiest way is [mise](https://mise.jdx.dev) (`mise install`). Without mise, enable pnpm via corepack (`npm install -g corepack && corepack enable`); the pnpm version is pinned in `package.json`.

```sh
pnpm install            # dependencies and Git hooks (lefthook)
pnpm dev                # web app on http://localhost:5174/webmail
cargo run -- --version  # the server, which only reports its version so far
```

The web app uses port 5174, so that it runs next to the hub's on 5173.

In a sandboxed shell with a read-only home directory, run `. scripts/dev/sandbox-env.sh` first; it moves the pnpm, npm and cargo caches to `$TMPDIR`.

## Checks

The same checks run in CI and, except for the build, in the `pre-push` hook. `just check` runs all but the build as well (`pnpm exec just check` if [just](https://just.systems) is not installed):

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
pnpm lint             # ESLint and Prettier (pnpm format fixes formatting)
pnpm check            # svelte-check and TypeScript
pnpm test             # Vitest and script tests
pnpm build            # web app to apps/web/build
```

CI also runs ShellCheck, actionlint, cargo deny (`deny.toml`) and cargo about (`about.toml`); see [the workflows](.github/workflows/README.md).

While iterating, run single test files: `pnpm --filter @roedy/webmail-web exec vitest run <file>` or `cargo test -p roedy-webmail-server <filter>`.

## Project layout

| Path | Content |
|---|---|
| `crates/server` | Server (Rust), binary `roedy-webmail` |
| `apps/web` | Web app (Svelte 5, SvelteKit as an SPA) under the base path `/webmail` |
| `scripts/` | Git hooks, developer tooling and tests of the repository itself |

## Conventions

- **Language:** code, comments, commits and docs are in English.
- **Web app:** imports with file extension.
- **Accessibility:** every interactive element must be usable with the keyboard and a screen reader, in the light and the dark theme.
- **Dependencies:** keep Webmail lightweight and justify new dependencies in the PR. Libraries that end up in the browser bundle belong in `dependencies`, build and test tools in `devDependencies`.
- **Pinning:** GitHub Actions by full commit SHA; Dependabot keeps them current. `scripts/action-pins.test.mjs` checks it in `pnpm test`.
- **Plans and work notes:** they stay outside the repository; do not add planning documents, and do not cite plan items or their numbers in code, docs, commits or pull requests: say what the code does, not when it was built.
- **Origin of code:** code from [Roedy Hub](https://github.com/roedylabs/hub) and Roedy Mail (same project, same licence) may be taken over and adapted; say so in the module comment. Do not copy code from other projects.

## Commits and pull requests

- Branch from `main` with a short-lived branch, e.g. `feat/compose` or `fix/token-refresh`.
- Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/en/): `<type>(<scope>): <description>` with the types `feat fix perf refactor docs test build ci chore style revert` and the scopes `server web jmap oauth ui contract ci deploy docs deps repo release`. The description starts lowercase and has no trailing period.
- Pull requests are squash-merged; the PR title becomes the commit and the changelog entry.
- Keep pull requests focused. Add tests, update the docs and include screenshots for UI changes (light and dark, desktop and mobile).
- CI and CodeQL run on every pull request; a maintainer reviews and merges.

## License

Roedy Webmail is licensed under the [GNU Affero General Public License v3.0 only](LICENSE). By submitting a contribution you agree that it is licensed under the same terms.
