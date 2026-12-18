# Security policy

## Supported versions

Roedy Webmail has no release yet. Security fixes go to `main`; once there are releases, they are made for the latest one only.

## Reporting a vulnerability

Please do **not** report security vulnerabilities via public issues or pull requests.

Use GitHub's private vulnerability reporting: **[Report a vulnerability](https://github.com/roedylabs/webmail/security/advisories/new)** (repository tab "Security" › "Report a vulnerability").

Please include the affected version or commit, a description and the impact, steps to reproduce and, if available, a suggested fix. We aim to acknowledge reports within a few days, keep you informed while we work on a fix, and agree on the time of disclosure with you. Reporters are credited in the advisory unless they prefer otherwise.

Vulnerabilities in the gateway, the sign-in or the signed identity belong to [Roedy Hub](https://github.com/roedylabs/hub/security/policy).

## Notes for operators

All apps behind the hub share one origin. A vulnerability in one app (such as cross-site scripting) affects every app and the hub; see the hub's [trust model](https://github.com/roedylabs/hub/blob/main/docs/app-contract.md#2-trust-model).
