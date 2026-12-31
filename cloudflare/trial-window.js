// An account cannot sign in until its email is verified. Preserve existing
// trial deadlines and use first verification for accounts confirmed from the
// rollout onwards, including pending signups. Both dates are server-owned.
export const TRIAL_DAYS = 30;
const rollout = "2026-12-31T07:00:00.000Z";
const rolloutMs = Date.parse(rollout);

export function trialEndsAt(user) {
  const created = Date.parse(user?.created_date || "");
  if (!Number.isFinite(created)) return 0;
  const confirmed = Date.parse(user?.confirmed_at || "");
  const useConfirmed = confirmed >= rolloutMs && confirmed > created && confirmed <= Date.now();
  return (useConfirmed ? confirmed : created) + TRIAL_DAYS * 86_400_000;
}

// Mirror the same cutoff in existing aggregate and Ember reports. Only SQL
// expressions supplied by the Worker are used here. Signup dates stay intact.
export function trialStartJulian(asOf = "'now'") {
  return `CASE WHEN julianday(u.confirmed_at) >= julianday('${rollout}')
    AND julianday(u.confirmed_at) > julianday(u.created_date)
    AND julianday(u.confirmed_at) <= julianday(${asOf})
    THEN julianday(u.confirmed_at) ELSE julianday(u.created_date) END`;
}
