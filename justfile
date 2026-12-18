# Development tasks (https://just.systems). `just` lists all recipes. Without
# just installed: `pnpm exec just …` (package rust-just, pinned in package.json).

set shell := ["bash", "-euo", "pipefail", "-c"]

# List recipes
default:
    @just --list

# All checks as in the pre-push hook
check:
    cargo fmt --all -- --check
    cargo clippy --workspace --all-targets -- -D warnings
    cargo test --workspace
    pnpm lint
    pnpm check
    pnpm test

# Build the web app (apps/web/build)
web:
    pnpm build
