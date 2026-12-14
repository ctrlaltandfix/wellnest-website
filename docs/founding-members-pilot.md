# Founding member pilot

## Launch gate
- Merge PR 216 only after reviewing its changes and resolving any conflicts.
- Restore the GitHub production environment deployment credentials (CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID); do not store credentials in source or documentation.
- Verify the deployed /founding-members.html URL returns the actual page rather than the application fallback.
- Test both CTAs on mobile and desktop, and confirm free signup, report preview and mailbox links work. Verify pricing and privacy terms live.
- Keep noindex during the targeted feedback pilot; do not add to sitemap until a permanent public campaign is warranted.
- No special subscription entitlements, discounts, reviews, or financial rewards are promised.

## Recruitment targets
10 voluntary adult testers initially, 50 as a stretch goal; not a cap or guaranteed outcome. Invite through approved community posts or warm introductions. Never scrape patient contacts, request medical records, send bulk unsolicited mail or imply endorsement. Follow each community's rules and applicable Australian marketing requirements.

## Moderator request (draft, not sent)
Hi, I'm Chris, the founder of WellNest, an Australian web and iPhone health diary. Would it be appropriate to invite adult volunteers to try our existing free plan and share optional product feedback in your community? I'm happy to use an approved feedback thread or not post at all. WellNest is commercial, with optional Premium features. There is no payment, review, or medical disclosure required. I won't contact members privately unless they initiate contact. Thank you for considering it.

## Approved community announcement (draft)
I'm Chris, the founder of WellNest. I've spent the past few years building an Australian health diary for people who want to organise everyday health records and prepare for appointments. I'm looking for 10 adult volunteer testers to tell me what works and what doesn't. You can try the free plan or report preview; no purchase or review is required. Please don't share private medical details in public or by email. Shared only with moderator permission. Add the verified campaign link after deployment.

## Feedback prompts
1. What did you expect to be able to do when opening WellNest?
2. Did you find the free plan or preview easily?
3. What was the first confusing or difficult step?
4. Would you use it again, and why?
5. What feature, if any, would you pay for?

## Measurement
Record aggregate weekly counts: people invited, opt-in testers, reported first-use completion, voluntary feedback, repeat use, and independently verified first payments. Use GA4 only if properly configured and consent-respecting; campaign referral tags are fixed generic strings, not condition names or person identifiers. Avoid collecting health information. Keep identifiable replies in the business mailbox, not this public repository. For first pilot use a simple manual count rather than a new database.

## Outreach status
Chronic Pain Australia and Painaustralia: sent 15 December 2026, no response found in initial check. Purple Bucket Foundation: sent 15 December 2026; response not yet confirmed. No additional external messages published by this change.

## Decision at day 30
If users return and identify a clear valuable paid feature, test an upgrade offer; if they struggle to activate, prioritise onboarding. If recruitment fails, test another permitted channel before assuming no demand. Do not launch Kickstarter until a specific costed project and evidence of initial interest exist.
