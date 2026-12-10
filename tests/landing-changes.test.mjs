// Each landing page change (tools/landing-changes.json) must be fully on or
// fully off, so the undo/redo switch keeps working.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stateOf } from '../tools/landing-changes.mjs';

const { changes } = JSON.parse(readFileSync(new URL('../tools/landing-changes.json', import.meta.url), 'utf8'));

for (const change of changes) {
  test(`landing change ${change.id} is fully on or off: ${change.title}`, () => {
    assert.notEqual(stateOf(change), 'mixed', 'Part of this change was edited by hand, so it can no longer be switched. Update tools/landing-changes.json.');
  });
}
