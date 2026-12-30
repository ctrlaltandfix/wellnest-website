// Private pages send signed-out people to sign in, then back to the page they wanted.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const app = readFileSync(new URL('../assets/index-calendar-20261117-wn3.js', import.meta.url), 'utf8');
const guard = app.match(/jb=(\(\{children:e\}\)=>\{let\{isAuthenticated:t[\s\S]*?replace:!0\}\)\})/)?.[1];

const visit = (state, pathname, search = '') => runInNewContext('(' + guard + ')({children:"page"})', {
  cs: () => ({ isAuthenticated: false, isLoadingAuth: false, isLoadingPublicSettings: false, ...state }),
  R: { jsx: (type, props) => ({ type, ...props }) }, Ji: 'redirect', window: { location: { pathname, search } },
});

test('signed-out visitors to a private page go to sign in and keep their page', () => {
  assert.ok(guard);
  for (const [path, search] of [['/dashboard', ''], ['/medications', ''], ['/dashboard', '?from_checkout=1&x=a b']]) {
    const result = visit({}, path, search);
    assert.equal(result.type, 'redirect');
    const target = new URL(result.to, 'https://wellnest.services');
    assert.equal(target.pathname, '/login');
    assert.equal(target.searchParams.get('from_url'), path + search);
  }
});

test('signed-in people see the page, and nobody is moved while the check is loading', () => {
  assert.equal(visit({ isAuthenticated: true }, '/dashboard'), 'page');
  assert.equal(visit({ isLoadingAuth: true }, '/dashboard').type, 'div');
});
