// One version for the whole repository (node --test scripts/): the root
// package.json and the crates (Cargo.toml) must not drift apart.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const read = (path) => readFileSync(join(import.meta.dirname, '..', path), 'utf8');
const version = JSON.parse(read('package.json')).version;

test('the version is SemVer 0.x', () => {
  assert.match(version, /^0\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-[0-9A-Za-z]+(\.[0-9A-Za-z]+)*)?$/);
});

test('Cargo.toml has the same version', () => {
  const cargo = read('Cargo.toml');
  const section = cargo.slice(cargo.indexOf('[workspace.package]'));
  assert.equal(/^version = "([^"]+)"$/m.exec(section)?.[1], version);
});
