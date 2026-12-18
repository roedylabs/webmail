# Roedy Webmail

**Email for [Roedy Hub](https://github.com/roedylabs/hub), on your own [Stalwart](https://stalw.art) mail server.**

> **Status:** just started, not usable yet. The repository holds the project's structure and tooling; the server only
> reports its version and the web app only shows its name.

Roedy Webmail is an app behind Roedy Hub, the gateway, central sign-in and home page of the Roedy apps. It starts with
email; Calendar and Contacts are planned for later, in the same app.

## How it will work

```text
Browser ──/webmail/…──► Roedy Hub ──signed identity──► Roedy Webmail
   │                                                         │ OAuth
   └──────────────── JMAP ─────────► Stalwart ◄──────────────┘
```

- **Sign-in comes from the hub.** Webmail has no users, passwords or sessions of its own: it checks the signed identity
  the hub sends with every request, as the hub's
  [app contract](https://github.com/roedylabs/hub/blob/main/docs/app-contract.md) describes.
- **Email accounts are connected with OAuth at Stalwart.** People sign in to their mail server there; Webmail never
  sees the password of an email account.
- **Email stays on the mail server.** The web app reads and writes it over JMAP; Webmail's server stores none of it.

## Development

```sh
pnpm install
pnpm dev                      # web app on http://localhost:5174/webmail
cargo run -- --version
```

Requires Node 26, pnpm 12 and Rust stable ([mise](https://mise.jdx.dev) installs them with `mise install`). See
[CONTRIBUTING.md](CONTRIBUTING.md) for the project layout, checks and conventions, and [SECURITY.md](SECURITY.md) for
reporting vulnerabilities.

## License

Roedy Webmail is free software under the [GNU Affero General Public License v3.0 only](LICENSE) (`AGPL-3.0-only`).
