# Condition-tracking card (landing page)

Source for `assets/wn-condition-card-20261212a.js`, which replaces the
"Track each condition in detail" card on the landing page. It renders inside a
shadow root so its Tailwind styles stay isolated from the rest of the site.

Rebuild: `cd tools/condition-card && npm install && npx vite build`, then copy
`dist/wn-condition-card-20261212a.js` into `assets/` (rename both the file and
the import in `assets/wn-landing-boost-loader-20261212a.js` if you version it).
