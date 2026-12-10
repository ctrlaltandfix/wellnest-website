// Switch the Dec 2026 landing page changes on or off, one at a time.
//
//   node tools/landing-changes.mjs status
//   node tools/landing-changes.mjs undo 3      (switch change 3 off)
//   node tools/landing-changes.mjs redo 3      (switch it back on)
//   node tools/landing-changes.mjs undo all | redo all
//
// Each change is a list of exact text swaps, kept in landing-changes.json.
// Nothing is changed unless every swap of that change matches exactly, so a
// change is never half applied. On GitHub the same thing runs from
// Actions > "Landing page changes" > Run workflow.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { changes } = JSON.parse(readFileSync(join(ROOT, "tools/landing-changes.json"), "utf8"));

const count = (text, part) => (part ? text.split(part).length - 1 : 0);
const read = (file) => readFileSync(join(ROOT, file), "utf8");

export function stateOf(change, files = {}) {
  let on = 0, off = 0;
  for (const e of change.edits) {
    const text = files[e.file] ?? read(e.file);
    if (count(text, e.after) === e.count) on++;
    else if (count(text, e.before) === e.count) off++;
  }
  if (on === change.edits.length) return "on";
  if (off === change.edits.length) return "off";
  return "mixed";
}

function swap(change, to) {
  const files = {};
  for (const e of change.edits) {
    const text = files[e.file] ?? read(e.file);
    const [from, into] = to === "on" ? [e.before, e.after] : [e.after, e.before];
    const n = count(text, from);
    if (n !== e.count) {
      throw new Error(`Change ${change.id} (${change.title}): expected ${e.count} match(es) in ${e.file}, found ${n}. Nothing was changed.`);
    }
    files[e.file] = text.split(from).join(into);
  }
  for (const [file, text] of Object.entries(files)) writeFileSync(join(ROOT, file), text);
}

function run(action, which) {
  if (action === "status" || !action) {
    for (const c of changes) console.log(`${String(c.id).padStart(2)}  ${stateOf(c).padEnd(5)}  ${c.title}`);
    return;
  }
  const to = { undo: "off", redo: "on" }[action];
  if (!to) throw new Error(`Use: status | undo <n|all> | redo <n|all>`);
  const picked = which === "all" ? changes : changes.filter((c) => String(c.id) === String(which));
  if (!picked.length) throw new Error(`No change numbered "${which}". Numbers: ${changes.map((c) => c.id).join(", ")}`);
  for (const c of picked) {
    const now = stateOf(c);
    if (now === to) { console.log(`Change ${c.id} is already ${to}: ${c.title}`); continue; }
    swap(c, to);
    console.log(`Change ${c.id} switched ${to}: ${c.title}`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try { run(process.argv[2], process.argv[3]); }
  catch (e) { console.error(e.message); process.exit(1); }
}
