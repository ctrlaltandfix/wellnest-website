# Condition-tracking card (landing page)

Source for `assets/wn-landing-cards-20261212b.js`, which replaces the
"Track each condition in detail" card on the landing page. It renders inside a
shadow root so its Tailwind styles stay isolated from the rest of the site.

Rebuild: `cd tools/condition-card && npm install && npx vite build`, then copy
`dist/wn-landing-cards-20261212b.js` into `assets/` (rename both the file and
the import in `assets/wn-landing-boost-loader-20261212a.js` if you version it).

Also mounts the "Your records, ready to share." (RecordsCard) and "Medications, appointments and health costs." (EverydayCareCard) cards from src/records.
