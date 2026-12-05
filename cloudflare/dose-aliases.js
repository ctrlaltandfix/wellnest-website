// Medication dose ticks shared between the website and the iPhone app.
//
// A tick is stored as a label in local_data.medlog[date]: "<medication id>__<slot>"
// (slot = morning | afternoon | evening | night), or "<medication id>" for a
// medication with no set times. The two apps label the same dose differently:
//   - the website uses the medication's record id ("k2x9f0a1b3c4__morning")
//   - the iPhone app uses its own ids, built from the medication name, and writes
//     several labels per dose ("panadol__morning", "med-panadol__morning",
//     "panadol", "med-panadol").
// So a tick or untick on one device only changed that device's labels, and the
// other device kept showing the old state. In particular an untick on the phone
// left the web label ticked, and an untick on the web left the phone's labels.
//
// This module:
//  1. links each phone medication id to the web medication with the same name
//     (learned from the phone's medication list when it saves, remembered in
//     data.med_aliases, with a name-slug fallback);
//  2. applies every tick or untick to all labels of that dose, and records
//     unticks as tombstones so an older copy cannot tick them again;
//  3. works out the phone's ticks and unticks from what it saved last time in the
//     same session (data.native_dose_seen), because the phone saves a full copy
//     without the sync revision, and the server used to merge such copies by
//     keeping every tick ever seen, which dropped unticks;
//  4. after each save, gives every ticked dose all of its labels for recent days,
//     so each app finds the label it looks for.
// Only recent days (WINDOW_DAYS) are rewritten; older history is left as it is.

export const WINDOW_DAYS = 14;
const SLOTS = new Set(['morning', 'afternoon', 'evening', 'night']);
const MED_LISTS = ['meds', 'wn-meds', 'medications', 'medication'];
const ID_FIELDS = ['id', 'legacy_id', 'uuid', 'medId', 'med_id', 'localId', 'local_id', 'nativeId', 'native_id', 'key'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const norm = (name) => String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
// A medication's names: its name and any "also known as" names (brand or generic).
const namesOf = (med) => [med?.name, ...String(med?.alsoKnownAs || med?.also_known_as || '').split(/[,;/]/)].map((n) => String(n || '').trim()).filter(Boolean);
// The spellings of a medication name the phone might use as a label, keyed by style
// ("plain", "med-plain", ...), so the style the phone uses for one medication can be
// reused for another it hasn't ticked yet.
export function nameStyles(name) {
  const n = norm(name);
  if (!n) return [];
  const plain = n.split('(')[0].trim();
  const forms = {
    full: n, short: plain,
    dashed: n.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), shortDashed: plain.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    joined: n.replace(/[^a-z0-9]+/g, ''), shortJoined: plain.replace(/[^a-z0-9]+/g, ''),
    underscored: n.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''),
  };
  const out = [];
  for (const [style, value] of Object.entries(forms)) if (value) { out.push([style, value]); out.push([`med-${style}`, `med-${value}`]); }
  return out;
}
export function nameSlugs(name) { return [...new Set(nameStyles(name).map(([, v]) => v))]; }

export function splitLabel(label) {
  const at = label.lastIndexOf('__');
  if (at > 0 && SLOTS.has(label.slice(at + 2))) return { base: label.slice(0, at), slot: label.slice(at + 2), sep: '__' };
  // The iPhone app also writes "panadol_morning" with a single underscore.
  const one = label.lastIndexOf('_');
  if (one > 0 && SLOTS.has(label.slice(one + 1)) && label[one - 1] !== '_') return { base: label.slice(0, one), slot: label.slice(one + 1), sep: '_' };
  return { base: label, slot: '', sep: '' };
}
const joinLabel = (base, slot, sep = '__') => (slot ? `${base}${sep}${slot}` : base);

function medList(local) {
  for (const key of MED_LISTS) if (Array.isArray(local?.[key]) && local[key].length) return local[key];
  return [];
}
function medIds(med) {
  const ids = new Set();
  for (const field of ID_FIELDS) {
    const v = med?.[field];
    if ((typeof v === 'string' && v && v.length <= 120) || Number.isFinite(v)) ids.add(String(v));
  }
  return ids;
}

/**
 * Link phone medication ids to web medication ids.
 * @param {object} known       previously learned { phoneId: webId }
 * @param {object} serverLocal the account's local_data (web medications are the source of truth)
 * @param {object|null} phoneLocal the phone's local_data from this save, if the phone is saving
 * @returns {{ aliases: object, groups: Map<string, Set<string>>, webOf: (base:string)=>string|null }}
 */
export function buildAliases(known, serverLocal, phoneLocal) {
  const webMeds = medList(serverLocal).filter((m) => m && typeof m === 'object' && m.id != null);
  const webIds = new Set(webMeds.map((m) => String(m.id)));
  const byName = new Map();
  for (const med of webMeds) {
    const key = norm(med.name);
    if (!key) continue;
    byName.set(key, byName.has(key) ? null : String(med.id)); // null marks a name shared by two medications
  }
  const slugTo = new Map();
  for (const med of webMeds) for (const name of namesOf(med)) for (const slug of nameSlugs(name)) slugTo.set(slug, slugTo.has(slug) && slugTo.get(slug) !== String(med.id) ? null : String(med.id));

  const aliases = {};
  for (const [phoneId, webId] of Object.entries(known || {})) if (webIds.has(webId) && !webIds.has(phoneId)) aliases[phoneId] = webId;
  // Name-based labels are only linked when the phone actually uses them, so each dose
  // carries the phone's real labels rather than every spelling of the name.
  const phoneBases = new Set(), styles = new Set();
  for (const list of Object.values(phoneLocal?.medlog || phoneLocal?.['wn-medlog'] || {})) {
    if (Array.isArray(list)) for (const label of list) if (typeof label === 'string') phoneBases.add(splitLabel(label).base.toLowerCase());
  }
  for (const med of medList(phoneLocal)) {
    if (!med || typeof med !== 'object') continue;
    const ids = medIds(med);
    const direct = [...ids].find((id) => webIds.has(id));
    const webId = direct || byName.get(norm(med.name)) || null;
    if (!webId) continue;
    for (const id of ids) if (!webIds.has(id)) aliases[id] = webId;
    for (const name of namesOf(med)) for (const [style, slug] of nameStyles(name)) if (!webIds.has(slug) && phoneBases.has(slug)) { aliases[slug] = webId; styles.add(style); }
  }
  // Medications the phone hasn't ticked yet get the label styles it uses for the others.
  if (styles.size) for (const med of webMeds) {
    for (const name of namesOf(med)) for (const [style, slug] of nameStyles(name)) if (styles.has(style) && !webIds.has(slug) && !aliases[slug]) {
      if (byName.get(norm(med.name)) === String(med.id)) aliases[slug] = String(med.id);
    }
  }

  const webOf = (base) => (webIds.has(base) ? base : aliases[base] || slugTo.get(String(base).toLowerCase()) || null);
  const timed = new Set(webMeds.filter((m) => Array.isArray(m.routine) && m.routine.length).map((m) => String(m.id)));
  const groups = new Map(); // webId -> every base that means that medication
  for (const id of webIds) groups.set(id, new Set([id]));
  for (const [alias, webId] of Object.entries(aliases)) groups.get(webId)?.add(alias);
  return { aliases, groups, webOf, timed };
}

/**
 * Every label that means the same dose as `label`, including itself.
 * `seps` says which slot separators are in use: { web: Set, phone: Set } (from labelStyles).
 */
export function labelsFor(label, { groups, webOf }, seps = { web: new Set(['__']), phone: new Set(['__']) }) {
  const { base, slot } = splitLabel(label);
  const webId = webOf(base);
  if (!webId) return [label];
  const out = new Set([label]);
  for (const alias of groups.get(webId) || []) {
    if (!slot) { out.add(alias); continue; }
    const kinds = alias === webId ? new Set(['__', ...seps.web]) : new Set(['__', ...seps.phone]);
    for (const sep of kinds) out.add(joinLabel(alias, slot, sep));
  }
  return [...out];
}

/** Which slot separators are in use for web ids and for phone labels, from recent days. */
export function labelStyles(medlog, alias, dates) {
  const seps = { web: new Set(['__']), phone: new Set(['__']) };
  for (const date of dates) for (const label of medlog?.[date] || []) {
    const { base, slot, sep } = splitLabel(label);
    const webId = slot && alias.webOf(base);
    if (webId) (base === webId ? seps.web : seps.phone).add(sep);
  }
  return seps;
}

function recentDates(today, days = WINDOW_DAYS) {
  const out = new Set();
  const base = new Date(`${today}T00:00:00Z`);
  for (let i = -1; i < days; i++) out.add(new Date(base.getTime() - i * 864e5).toISOString().slice(0, 10));
  return out;
}

function tokensOf(log, dates) {
  const out = {};
  for (const [date, list] of Object.entries(log || {})) {
    if (!DATE_RE.test(date) || !Array.isArray(list) || (dates && !dates.has(date))) continue;
    out[date] = [...new Set(list.filter((t) => typeof t === 'string' && t.length <= 500))].sort();
  }
  return out;
}

/**
 * The phone's ticks and unticks since its last save in this session.
 * The phone saves its whole dose log without the sync revision, so a label
 * missing from this copy is only an untick if this session had sent it before.
 */
export function phoneChanges(previous, current, dates) {
  const ops = [];
  if (!previous) return ops;
  const prevCount = Object.values(previous).reduce((n, l) => n + l.length, 0);
  const curCount = Object.values(current).reduce((n, l) => n + l.length, 0);
  const looksEmpty = curCount === 0 && prevCount > 3; // a failed load, not a wave of unticks
  for (const date of dates) {
    const before = new Set(previous[date] || []), after = new Set(current[date] || []);
    for (const label of after) if (!before.has(label)) ops.push({ date, token: label, taken: true });
    if (!looksEmpty) for (const label of before) if (!after.has(label)) ops.push({ date, token: label, taken: false });
  }
  return ops;
}

/**
 * Bring the merged dose log in line across both apps.
 * @param {object} args
 *  medlog, deleted   the result of the existing merge ({date:[labels]}, ["[date,label]", ...])
 *  ops               dose changes to apply: the client's _dose_ops plus phoneChanges()
 *  alias             buildAliases() result
 *  today             YYYY-MM-DD
 * @returns {{ medlog: object, deleted: string[] }}
 */
export function reconcileDoses({ medlog, deleted, ops = [], alias, today }) {
  const days = {};
  for (const [date, list] of Object.entries(medlog || {})) days[date] = new Set(list);
  const tomb = new Set(deleted || []);
  const key = (date, label) => JSON.stringify([date, label]);
  const window = recentDates(today);
  const seps = labelStyles(medlog, alias, window);
  const labelsOf = (label) => labelsFor(label, alias, seps);

  // 1. Apply each change to every label of the dose; the latest change for a dose wins.
  const latest = new Map();
  for (const op of ops) {
    if (!op || !DATE_RE.test(op.date) || typeof op.token !== 'string' || typeof op.taken !== 'boolean') continue;
    const { base, slot } = splitLabel(op.token);
    latest.set(JSON.stringify([op.date, alias.webOf(base) || base, slot]), op);
  }
  for (const op of latest.values()) {
    const set = (days[op.date] ||= new Set());
    for (const label of labelsOf(op.token)) {
      if (op.taken) { set.add(label); tomb.delete(key(op.date, label)); }
      else { set.delete(label); tomb.add(key(op.date, label)); }
    }
  }

  // 2. Recent days: a ticked dose carries every label, an unticked one none.
  for (const date of window) {
    const set = days[date];
    if (!set) continue;
    for (const label of [...set]) {
      const all = labelsOf(label);
      if (all.some((l) => tomb.has(key(date, l)) && !ops.some((o) => o.date === date && o.taken && all.includes(o.token)))) {
        // A tombstoned label came back from an older copy: keep the dose unticked.
        for (const l of all) set.delete(l);
        continue;
      }
      for (const l of all) set.add(l);
    }
  }

  // 3. For a medication with set times, the phone also writes a label with no time
  //    ("panadol"). It follows the timed ticks: there while any time that day is ticked.
  for (const date of window) {
    const set = days[date];
    if (!set) continue;
    for (const webId of alias.timed || []) {
      const names = alias.groups.get(webId) || new Set([webId]);
      const anyTime = [...set].some((label) => { const { base, slot } = splitLabel(label); return slot && names.has(base); });
      for (const name of names) {
        if (anyTime && name !== webId) set.add(name);
        else if (!anyTime) set.delete(name);
      }
      if (anyTime) set.delete(webId); // the website never uses an untimed label for a timed medication
    }
  }

  const out = {};
  for (const date of Object.keys(days).sort()) if (days[date].size) out[date] = [...days[date]].sort();
  return { medlog: out, deleted: [...tomb].sort() };
}

/** What a phone session last saved, for working out its next changes. Keeps 5 sessions. */
export function rememberPhone(seen, sessionId, current, now = Date.now()) {
  const next = { ...(seen && typeof seen === 'object' ? seen : {}) };
  next[sessionId] = { at: now, log: current };
  const keep = Object.entries(next).sort((a, b) => (b[1]?.at || 0) - (a[1]?.at || 0)).slice(0, 5);
  return Object.fromEntries(keep);
}

export { tokensOf, recentDates };
