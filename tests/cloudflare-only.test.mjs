import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import worker from '../cloudflare/worker.js';

const originalFetch = globalThis.fetch;
globalThis.fetch = () => { throw new Error('Unexpected outbound request'); };
after(() => { globalThis.fetch = originalFetch; });
const env = { DB: { prepare: () => ({}), batch: async () => [] } };
const request = path => new Request('https://wellnest.services' + path);

test('Cloudflare protects account and data routes without a session', async () => {
  for (const path of ['/api/auth/me', '/api/entities/Expense']) {
    const response = await worker.fetch(request(path), env);
    assert.equal(response.status, 401, path);
  }
});

test('legacy identity client path is handled locally by Cloudflare', async () => {
  const canonical = await worker.fetch(request('/api/_identity/user'), env);
  const legacy = await worker.fetch(request('/.netlify/identity/user'), env);
  assert.equal(canonical.status, 401);
  assert.equal(legacy.status, canonical.status);
  assert.equal(await legacy.text(), await canonical.text());
});

test('Netlify deployment files and server dependencies are absent', () => {
  assert.equal(existsSync('netlify.toml'), false);
  assert.equal(existsSync('netlify'), false);
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  for (const name of Object.keys(pkg.dependencies || {})) assert.equal(name.startsWith('@netlify/'), false);
});
