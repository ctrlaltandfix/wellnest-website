# Production source

`wrangler.jsonc` deploys `cloudflare/entry.js`, a small wrapper that adds the admin outreach API and delegates all existing routes and scheduled events to `cloudflare/worker.js`. That file now includes the
self-contained production Worker recovered from Cloudflare on 12 November 2026,
including calendar OAuth, subscriptions, quick-add/download pages, account
analytics and discoverability response transforms. It contains no secret values;
credentials remain in Cloudflare bindings.

The other modules retain the earlier modular implementation and are used by
existing unit tests. They are not imported by this self-contained entry point.
Changes to those modules alone will not update production. Edit and test
`worker.js` until a separate refactor restores modular imports with parity tests.

Run `node --test tests/*.test.mjs` and `node tools/build-cloudflare.mjs` before
publishing. Production deployment is handled by
`.github/workflows/deploy-cloudflare.yml` after every push to `main`, or manually
through GitHub Actions. Configure the `production` GitHub Environment with these
secrets:

- `CLOUDFLARE_API_TOKEN`: a scoped token with permission to deploy Workers.
- `CLOUDFLARE_ACCOUNT_ID`: the account ID that owns the `wellnest` Worker.

The workflow runs the same tests and Cloudflare build used by verification before
deploying with `wrangler.jsonc`. The config keeps dashboard-managed variables and
secrets (`keep_vars: true`); no production secret values belong in GitHub or this
repository. Configure the Verify WellNest check as required in GitHub branch rules
if merge enforcement is wanted.

Avoid direct dashboard code edits. If an emergency edit is necessary, reconcile
it into the repository before the next repository deployment. Preserve Cloudflare
secrets, bindings and assets; never commit access tokens or production data.

## Legacy identity compatibility

The former Netlify deployment configuration, server functions and PostgreSQL migrations
are retained in Git history, not the current Cloudflare runtime. The prebuilt frontend still
uses a Netlify Identity-compatible client. The bootstrap and Worker map its identity requests
to the Cloudflare identity API; the compatibility paths do not require a Netlify site.
Replacing the bundled client requires a separate frontend rebuild and sign-in testing.
