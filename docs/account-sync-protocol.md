# Account record sync

The web tracker sends `_sync_protocol: 2`, `_tracker_ops`, and `_dose_ops` on
CloudDataBackup writes. Transport metadata is stripped before persistence.
Each tracker operation contains `key`, `entry`, `deleted`, and `base` (the record
observed before the edit, or null for a new record). The server merges unchanged
fields with the current account version. Concurrent edits to the same field or
deleting a concurrently edited record return HTTP 409; pending local changes
remain queued rather than being discarded. A retry without resolving that
conflict is not guaranteed to succeed; preserve/export local records for review.

Collections: pain, asthma, ep, meds, appts, contacts, exercises, reflection.
Structured records: settings, emergency, asthmaPlan, emergCheck, hospBag.
Dose check-offs use the separate explicit `_dose_ops` protocol.
Expenses and files use separate entity/private-file storage, not these backup
arrays. Device navigation preferences are intentionally device-specific.

Stable record IDs are required for edit/delete reconciliation. Snapshots preserve
existing and missing records rather than interpreting omissions as deletions.
Tombstones prevent resurrection. The existing compare-and-swap save loop re-reads
the current account snapshot when a concurrent write wins.

Legacy clients without operation metadata can contribute new record IDs.
For existing records, snapshot edits require the exact server-issued
`data.sync_revision` returned with the snapshot the client edited. Client clocks
and saved_at no longer authorize replacement. Each committed backup increments
this revision under the existing database compare-and-swap. Missing or stale
revisions on differing legacy records return 409 without writing. Legacy clients
that do not retain revision metadata need an update; do not retry by blindly
attaching a fresh revision to an old snapshot.

Desktop storage-change events include the value immediately before the user's
edit. Only the delta from that value is queued, so a phone-only record absent
from a stale desktop view is not misinterpreted as a deletion. Dose operations
include `baseTaken`; older uncheck operations without this baseline are rejected.
Malformed/partial account backups and backup-key changes cannot fall through to
the generic replacement handler. Other backup types retain their existing routes.

The native iPhone implementation has not been inspected or changed. Test native
record edits, deletes and dose toggles against this protocol before claiming
end-to-end compatibility. Conflicts retain local changes; resolution UI remains
future work.

The visible web dashboard polls through the shared tracker every 30 seconds and
again whenever it becomes visible; manual routine/account sync uses that same
queue and applies server-returned records before refreshing the dashboard.
A poll only saves when a collection's records differ in content (ignoring order
and emptied dose days). Saving on every poll bumped `sync_revision` every 30
seconds, which made the iPhone's next save stale, so its unchecks and medication
edits were rejected with 409.

Native (`WellNest/` user agent) snapshots made from the current revision also
reconcile medications: an omitted medication is deleted and a changed one is
edited, as for appointments. Stale snapshots stay passive, and an empty list
replacing several medications is ignored.

## Sessions and signing out

Each access token carries a `session_id` (a prefix of the hash of the refresh
token it was issued with). `POST /api/_identity/logout` deletes only that
session's refresh token, so signing out of the website no longer signs the
iPhone app out. Before December 2026 it deleted every refresh token for the
account; iPhone Google sign-ins have no password to fall back on, so the phone's
token refresh failed with `invalid_grant` and it stopped syncing dose ticks in
both directions. Changing the password still ends every session.
`tests/session-sync.integration.mjs` checks this and two-way dose sync against
a local worker.

## Dose labels across the website and the iPhone app

The website labels a dose `<medication record id>__<slot>`. The iPhone app keeps
the same medication records but labels doses by medication name, and writes up to
four labels per dose (`panadol__morning`, `med-panadol__morning`, `panadol`,
`med-panadol`). So a tick or untick on one app never reached the label the other
app reads. The phone also saves its whole dose log without `sync_revision`, which
the server merged by keeping every tick it had seen, so phone unticks were lost;
and phone untick operations without `baseTaken` were rejected with 409.

`cloudflare/dose-aliases.js` (December 2026) now, for the last 14 days:
- links phone labels to web medications by name (and any phone medication ids),
  remembered in `data.med_aliases`;
- applies each tick or untick to every label of that dose, tombstoning unticks;
- works out the phone's ticks and unticks by comparing its copy with the copy the
  same session saved last time (`data.native_dose_seen`, keyed by `session_id`);
  an empty copy after a failed load is not treated as unticking everything;
- applies phone unticks that carry no `baseTaken` instead of rejecting the save;
- keeps the phone's untimed label (`panadol`) in step with that medication's timed ticks;
- reads single-underscore slots (`panadol_morning`, `<web id>_morning`) as well as `__`,
  and writes back only the separators found in recent labels;
- links labels built from a medication's `alsoKnownAs` name as well as its `name`.

Tests: `tests/dose-aliases.test.mjs` and the dose part of
`tests/session-sync.integration.mjs`.

## Diagnosing the iPhone app

`/admin` sync log (table `sync_log`, 3000 entries) records for iPhone requests an
`auth` block: the access token's issue time, minutes to expiry, session fingerprint
and whether it was accepted, and for token renewals whether the offered refresh
token still exists (fingerprints are 8 characters of the SHA-256 of the token).
Google sign-ins are logged as method `GOOGLE` with the new session's fingerprint
and whether they returned to the app. In December 2026 this showed the phone
still presenting a 22 November sign-in until a Google sign-in from the app at
10:59 (Sydney) on 5 December, after which every phone request was accepted.
