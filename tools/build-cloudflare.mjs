// Builds the Cloudflare copy of WellNest, served at the root of wellnest.services.
//
// The repo is built for GitHub Pages, where every link starts with
// /wellnest-website/. This copies the website files into dist-cloudflare/ and
// removes that prefix from every page, script and stylesheet, so Cloudflare can
// serve clean addresses like https://wellnest.services/dashboard.
//
// Runs automatically on every Cloudflare deploy (wrangler.jsonc "build").
// Manual run: node tools/build-cloudflare.mjs
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { stripBase } from "../cloudflare/sitepaths.js";
import { formatFooter } from "./footer.mjs";
import { homepage } from "./homepage.mjs";
import { discovery } from "./discovery.mjs";
import { trackerComparison } from "./tracker-comparison.mjs";
import { clinicHandout } from "./clinic-handout.mjs";
import { accountLoading, planDetails } from "./plan-details.mjs";
import { trialLinks } from "./trial-links.mjs";
import { signupCallback } from "./signup-callback.mjs";
import { shareKit } from "./share-kit.mjs";
import { kitActions } from "./kit-actions.mjs";
import { chartSignup } from "./chart-signup.mjs";
import { guideSignup } from "./guide-signup.mjs";
import { freeToolStart } from "./free-tool-start.mjs";
import { accountPage } from "./account-page.mjs";
import { publicOnlyScripts } from "../cloudflare/outside-scripts.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "dist-cloudflare");
const BASE = "/wellnest-website";

// Not part of the website (server code, tooling, config).
const SKIP = new Set([
  ".git", ".github", ".wrangler", "node_modules", "dist-cloudflare",
  "netlify", "netlify.toml", "tools", "tests", "cloudflare",
  "package.json", "package-lock.json", "wrangler.jsonc",
  ".assetsignore", ".gitignore", "github-pages-bridge.ts",
]);
const TEXT = new Set([".html", ".js", ".mjs", ".css"]);

// Site statistics (see cloudflare/analytics.js): every page except /admin loads
// /wn-stats.js, which is only added to the Cloudflare copy of the site.
const STATS_TAG = '<script defer src="/wn-stats.js"></script>';
function addStats(html, rel) {
  if (rel.startsWith("admin/") || html.includes(STATS_TAG) || !html.includes("</head>")) return html;
  return html.replace("</head>", STATS_TAG + "\n</head>");
}


rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

let files = 0, changed = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const src = join(dir, name);
    const rel = relative(ROOT, src);
    if (dir === ROOT && SKIP.has(name)) continue;
    const dest = join(OUT, rel);
    if (statSync(src).isDirectory()) {
      mkdirSync(dest, { recursive: true });
      walk(src);
      continue;
    }
    files++;
    if (TEXT.has(extname(name))) {
      const text = readFileSync(src, "utf8");
      const file = rel.split("\\").join("/");
      let out = homepage(discovery(trackerComparison(stripBase(text), file), file), file);
      out = trialLinks(formatFooter(out), file);
      out = signupCallback(out, file);
      out = clinicHandout(out, file);
      out = planDetails(out, file);
      out = accountLoading(out, file);
      out = shareKit(out, file);
      out = kitActions(out, file);
      out = chartSignup(out, file);
      out = guideSignup(out, file);
      out = freeToolStart(out, file);
      if (extname(name) === ".html") out = publicOnlyScripts(addStats(out, file));
      if (out !== text) changed++;
      writeFileSync(dest, out);
    } else {
      cpSync(src, dest);
    }
  }
}
walk(ROOT);
const account = accountPage(readFileSync(join(OUT, "404.html"), "utf8"));
for (const name of ["signup", "login"]) {
  writeFileSync(join(OUT, name + ".html"), account, { flag: "wx" });
  files++;
}
cpSync(join(ROOT, "tools", "wn-stats.js"), join(OUT, "wn-stats.js"));
cpSync(join(ROOT, "tools", "wn-trial-links.js"), join(OUT, "wn-trial-links.js"));

const leftover = [];
(function check(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) check(p);
    else if (TEXT.has(extname(name)) && readFileSync(p, "utf8").includes("wellnest-website")) leftover.push(relative(OUT, p));
  }
})(OUT);

console.log(`Cloudflare build: ${files} files, ${changed} rewritten for the site root -> dist-cloudflare/`);
if (leftover.length) {
  console.error("Still mentions wellnest-website:", leftover.slice(0, 10).join(", "));
  process.exit(1);
}
