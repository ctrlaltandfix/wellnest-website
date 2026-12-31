const ACCOUNT_QUERY = `SELECT u.id, u.email, u.full_name, u.provider, u.role, u.created_date, u.confirmed_at,
  json_extract(CASE WHEN json_valid(u.data) THEN u.data ELSE '{}' END, '$.complimentary_full_access') AS complimentary,
  json_extract(CASE WHEN json_valid(u.data) THEN u.data ELSE '{}' END, '$.subscription_tier') AS account_tier,
  s.customer_id, s.subscription_id, s.status, s.plan, s.current_period_end, s.cancel_at_period_end
  FROM users u LEFT JOIN subscriptions s ON s.user_id = u.id`;

const PAGE_SIZE = 25;
// Only this admin may permanently remove WellNest accounts.
const ACCOUNT_REMOVER_EMAIL = 'email.chrisgreenfield@gmail.com';
const canRemoveAccounts = (actor) => String(actor?.email || '').trim().toLowerCase() === ACCOUNT_REMOVER_EMAIL;
// Stripe states where the person may still be billed: cancel in Stripe first.
const BILLABLE = new Set(['active', 'trialing', 'past_due', 'unpaid', 'incomplete']);
const AUDIT_SCHEMA = `CREATE TABLE IF NOT EXISTS account_admin_audit (
  id TEXT PRIMARY KEY, actor_id TEXT NOT NULL, user_id TEXT NOT NULL,
  action TEXT NOT NULL, created_date TEXT NOT NULL
)`;
const ACCESS_FIELD = "COALESCE(json_extract(CASE WHEN json_valid(data) THEN data ELSE '{}' END, '$.complimentary_full_access'), 0)";

function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } });
}

function error(message, status) {
  return json({ error: message }, status);
}

function dashboardLink(env, kind, id) {
  if (!id || !/^(?:cus|sub)_[A-Za-z0-9]+$/.test(id)) return null;
  const test = /^(?:sk|rk)_test_/.test(env.STRIPE_SECRET_KEY || '') ? 'test/' : '';
  return 'https://dashboard.stripe.com/' + test + kind + '/' + id;
}

function accountView(env, account, actor) {
  return {
    app: 'wellnest',
    id: account.id,
    email: account.email,
    name: account.full_name,
    provider: account.provider,
    canManage: account.role !== 'admin' && account.id !== actor.id,
    canRemove: canRemoveAccounts(actor) && account.role !== 'admin' && account.id !== actor.id,
    createdAt: account.created_date,
    confirmedAt: account.confirmed_at,
    complimentary: Boolean(account.complimentary),
    accountTier: account.account_tier || 'free',
    billing: {
      status: account.status || 'none',
      plan: account.plan,
      periodEnd: account.current_period_end,
      ending: Boolean(account.cancel_at_period_end),
      customerUrl: dashboardLink(env, 'customers', account.customer_id),
      subscriptionUrl: dashboardLink(env, 'subscriptions', account.subscription_id),
    },
  };
}

async function listAccounts(env, params, actor) {
  const term = (params.get('q') || '').trim().slice(0, 160);
  const cursor = params.get('after');
  let after;
  if (cursor) {
    try {
      after = JSON.parse(cursor);
      if (!Array.isArray(after) || after.length !== 2 || after.some(value => typeof value !== 'string' || value.length > 160)) throw Error();
    } catch {
      return error('Invalid account page.', 400);
    }
  }
  const conditions = [];
  const bindings = [];
  if (term) {
    conditions.push("(instr(lower(u.email), lower(?)) > 0 OR instr(lower(u.full_name), lower(?)) > 0 OR u.id = ? OR s.customer_id = ? OR s.subscription_id = ?)");
    bindings.push(term, term, term, term, term);
  }
  if (after) {
    conditions.push('(u.created_date, u.id) < (?, ?)');
    bindings.push(...after);
  }
  const where = conditions.length ? ' WHERE ' + conditions.join(' AND ') : '';
  const { results } = await env.DB.prepare(ACCOUNT_QUERY + where + ' ORDER BY u.created_date DESC, u.id DESC LIMIT ?')
    .bind(...bindings, PAGE_SIZE + 1).all();
  const page = results.slice(0, PAGE_SIZE);
  const last = page.at(-1);
  return json({
    accounts: page.map(account => accountView(env, account, actor)),
    next: results.length > PAGE_SIZE ? JSON.stringify([last.created_date, last.id]) : null,
  });
}

async function checkoutDetails(env, stripe, account) {
  if (!account.customer_id) return json({ checkout: null, linked: false });
  if (!env.STRIPE_SECRET_KEY) return error('Stripe is unavailable. The saved billing summary is still shown.', 503);
  let startingAfter;
  try {
    do {
      const page = await stripe(env, 'GET', 'checkout/sessions', {
        customer: account.customer_id,
        status: 'complete',
        ...(account.subscription_id ? { subscription: account.subscription_id } : {}),
        limit: 100,
        starting_after: startingAfter,
      });
      const session = page.data.find(item => {
        if (item.mode !== 'subscription') return false;
        const references = [item.client_reference_id, item.metadata?.user_id].filter(Boolean);
        return references.length ? references.every(id => id === account.id) :
          Boolean(account.subscription_id && item.subscription === account.subscription_id);
      });
      if (session) {
        return json({ linked: true, checkout: {
          source: session.payment_link ? 'Stripe Payment Link' : 'Stripe Checkout',
          startedAt: session.created,
          paymentStatus: session.payment_status,
        } });
      }
      startingAfter = page.has_more ? page.data.at(-1)?.id : null;
    } while (startingAfter);
    return json({ checkout: null, linked: true });
  } catch {
    return error('Could not load Checkout details from Stripe. Try again shortly.', 502);
  }
}

async function updateAccess(request, env, actor, account) {
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin) return error('Account changes must come from the WellNest admin page.', 403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return error('Expected JSON.', 415);
  const body = await request.json().catch(() => null);
  if (typeof body?.complimentary !== 'boolean') return error('Choose whether to grant complimentary access.', 400);
  if (account.id === actor.id || account.role === 'admin') return error('Admin access is managed separately.', 403);
  if (body.complimentary && !account.confirmed_at) return error('The user must confirm their email first.', 409);
  const enabled = Number(body.complimentary);
  const now = new Date().toISOString();
  const allowed = "id = ? AND role <> 'admin' AND (? = 0 OR confirmed_at IS NOT NULL) " +
    "AND json_type(CASE WHEN json_valid(data) THEN data ELSE 'null' END) = 'object'";
  await env.DB.prepare(AUDIT_SCHEMA).run();
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO account_admin_audit (id, actor_id, user_id, action, created_date)
      SELECT ?, ?, id, ?, ? FROM users WHERE ${allowed} AND ${ACCESS_FIELD} <> ?`)
      .bind(crypto.randomUUID(), actor.id, enabled ? 'grant_complimentary' : 'revoke_complimentary', now, account.id, enabled, enabled),
    env.DB.prepare(`UPDATE users SET data = json_set(CASE WHEN json_valid(data) THEN data ELSE '{}' END,
      '$.complimentary_full_access', json(?)), updated_date = ? WHERE ${allowed} AND ${ACCESS_FIELD} <> ?`)
      .bind(String(body.complimentary), now, account.id, enabled, enabled),
  ]);
  const updated = await env.DB.prepare(ACCOUNT_QUERY + ' WHERE u.id = ?').bind(account.id).first();
  if (!updated) return error('This account no longer exists.', 404);
  if (Boolean(updated.complimentary) !== body.complimentary) return error('The account changed. Refresh and try again.', 409);
  return json({ account: accountView(env, updated, actor) });
}

async function removeAccount(request, env, actor, account) {
  if (!canRemoveAccounts(actor)) return error('Only the account owner admin can remove users.', 403);
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin) return error('Account changes must come from the WellNest admin page.', 403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return error('Expected JSON.', 415);
  const body = await request.json().catch(() => null);
  if (String(body?.confirmEmail || '').trim().toLowerCase() !== String(account.email).toLowerCase()) {
    return error('Type the account email exactly to confirm removal.', 400);
  }
  if (account.id === actor.id || account.role === 'admin') return error('Admin accounts cannot be removed here.', 403);
  if (BILLABLE.has(account.status) && !account.cancel_at_period_end) {
    return error('This account has a live Stripe subscription. Cancel it in Stripe first, then remove the user.', 409);
  }
  const id = account.id;
  await env.DB.prepare(AUDIT_SCHEMA).run();
  // Some tables are created on first use, so only clear the ones that exist.
  const { results: tables } = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = ?").bind('table').all();
  const has = new Set(tables.map(row => row.name));
  const clear = (table, sql) => has.has(table) ? [env.DB.prepare(sql).bind(id)] : [];
  await env.DB.batch([
    env.DB.prepare('INSERT INTO account_admin_audit (id, actor_id, user_id, action, created_date) VALUES (?, ?, ?, ?, ?)')
      .bind(crypto.randomUUID(), actor.id, id, 'remove_account:' + account.email, new Date().toISOString()),
    ...clear('upload_chunks', 'DELETE FROM upload_chunks WHERE upload_id IN (SELECT id FROM uploads WHERE owner_id = ?)'),
    ...clear('uploads', 'DELETE FROM uploads WHERE owner_id = ?'),
    ...clear('file_chunks', 'DELETE FROM file_chunks WHERE file_id IN (SELECT id FROM files WHERE owner_id = ?)'),
    ...clear('files', 'DELETE FROM files WHERE owner_id = ?'),
    ...clear('records', 'DELETE FROM records WHERE owner_id = ?'),
    ...clear('tokens', 'DELETE FROM tokens WHERE user_id = ?'),
    ...clear('calendar_subscriptions', 'DELETE FROM calendar_subscriptions WHERE owner_id = ?'),
    ...clear('google_calendar', 'DELETE FROM google_calendar WHERE owner_id = ?'),
    ...clear('subscriptions', 'DELETE FROM subscriptions WHERE user_id = ?'),
    ...clear('marketing_choices', 'DELETE FROM marketing_choices WHERE user_id = ?'),
    env.DB.prepare("DELETE FROM users WHERE id = ? AND role <> 'admin'").bind(id),
  ]);
  const still = await env.DB.prepare('SELECT id FROM users WHERE id = ?').bind(id).first();
  if (still) return error('The account could not be removed. Try again.', 500);
  return json({ removed: id });
}

export async function handleAccountAdmin(request, env, user, { isAdmin, ensureBilling, stripe }) {
  if (!await isAdmin(env, user)) return error('Only site admins can manage user accounts.', 403);
  const { searchParams: params } = new URL(request.url);
  const app = params.get('app') || 'wellnest';
  if (!['wellnest', 'doodleverse'].includes(app)) return error('Unknown application.', 400);
  if (app === 'doodleverse') return doodleverseAccounts(request, env, params);
  await ensureBilling(env);
  const id = params.get('id');
  if (request.method === 'GET' && !id) return listAccounts(env, params, user);
  if (!['GET', 'POST', 'DELETE'].includes(request.method)) return error('Method not allowed.', 405);
  if (!id || id.length > 160) return error('An account ID is required.', 400);
  const account = await env.DB.prepare(ACCOUNT_QUERY + ' WHERE u.id = ?').bind(id).first();
  if (!account) return error('Account not found.', 404);
  if (request.method === 'DELETE') return removeAccount(request, env, user, account);
  return request.method === 'GET' ? checkoutDetails(env, stripe, account) : updateAccess(request, env, user, account);
}

// Doodleverse uses independent email-link identities. Never join them by email.
async function doodleverseAccounts(request, env, params) {
  if (request.method !== 'GET') return error('Manage Doodleverse billing in Stripe. Complimentary access is only available for WellNest.', 405);
  if (!env.DOODLEVERSE_DB) return error('Doodleverse account administration is temporarily unavailable.', 503);
  const conditions = [], bindings = [];
  const id = params.get('id');
  if (id) { conditions.push('u.id = ?'); bindings.push(id); }
  const term = (params.get('q') || '').trim().slice(0, 160);
  if (term) {
    conditions.push('(instr(lower(u.email), lower(?)) > 0 OR u.id = ? OR b.customer_id = ?)');
    bindings.push(term, term, term);
  }
  if (params.has('after')) {
    try {
      const after = JSON.parse(params.get('after'));
      if (!Array.isArray(after) || after.length !== 2 || !Number.isSafeInteger(after[0]) || typeof after[1] !== 'string' || after[1].length > 160) throw Error();
      conditions.push('(u.created_at, u.id) < (?, ?)'); bindings.push(...after);
    } catch { return error('Invalid account page.', 400); }
  }
  const { results } = await env.DOODLEVERSE_DB.prepare(`SELECT u.id, u.email, u.created_at, b.customer_id
    FROM scribblesphere_users u LEFT JOIN scribblesphere_billing b ON b.user_id = u.id
    ${conditions.length ? 'WHERE ' + conditions.join(' AND ') : ''}
    ORDER BY u.created_at DESC, u.id DESC LIMIT ?`).bind(...bindings, PAGE_SIZE + 1).all();
  const page = results.slice(0, PAGE_SIZE), last = page.at(-1);
  const accounts = page.map(row => ({
    app: 'doodleverse', id: row.id, email: row.email, name: null, provider: 'email_link',
    createdAt: row.created_at, confirmedAt: row.created_at, canManage: false,
    capabilities: { complimentary: false, checkout: false },
    billing: { status: row.customer_id ? 'check_in_stripe' : 'none', plan: null,
      periodEnd: null, ending: false, subscriptionUrl: null,
      customerUrl: dashboardLink({}, 'customers', row.customer_id) },
  }));
  if (id) return accounts.length ? json({ account: accounts[0], checkout: null }) : error('Account not found.', 404);
  return json({ accounts, next: results.length > PAGE_SIZE ? JSON.stringify([last.created_at, last.id]) : null });
}
