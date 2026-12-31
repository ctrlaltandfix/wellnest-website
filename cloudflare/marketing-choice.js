// Marketing emails: the optional yes or no asked at sign-up (assets/wn-login-20261202a.js).
//
// Nobody is emailed marketing unless their MARKETING_SQL value is 'yes'. A skipped question, an account
// from before the question existed and an unsubscribed address all count as no. Account emails
// (confirmation, password reset) are not marketing and don't look here.

// Exactly what the person saw beside each answer, kept with the answer as the record of it.
export const WORDING = {
  yes: 'Email me tips for getting started and reminders about my free trial and Premium. I can unsubscribe at any time.',
  no: "Don't send me marketing emails.",
};

export async function ensureMarketing(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS marketing_choices (
    user_id TEXT PRIMARY KEY, choice TEXT NOT NULL, wording TEXT NOT NULL, source TEXT NOT NULL, created TEXT NOT NULL)`).run();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_suppressions (email TEXT PRIMARY KEY COLLATE NOCASE, created TEXT NOT NULL, source TEXT)').run();
}

export const cleanChoice = value => (value === 'yes' || value === 'no' ? value : null);

// Google sign-up is a page visit, so its answer arrives in a short-lived cookie. Email sign-up
// sends marketing_emails in the request instead.
export const choiceFromCookie = request =>
  cleanChoice((request.headers.get('Cookie') || '').match(/(?:^|;\s*)wn_marketing=(yes|no)(?:;|$)/)?.[1]);

// Never stops somebody signing up. If an answer can't be saved, there is no yes, so no marketing.
export async function saveChoice(env, userId, choice, source) {
  try {
    await ensureMarketing(env);
    // Remove the old answer first, so a failed save can never leave an earlier yes behind.
    await env.DB.prepare('DELETE FROM marketing_choices WHERE user_id = ?').bind(userId).run();
    if (cleanChoice(choice)) {
      await env.DB.prepare('INSERT INTO marketing_choices (user_id, choice, wording, source, created) VALUES (?, ?, ?, ?, ?)')
        .bind(userId, choice, WORDING[choice], source, new Date().toISOString()).run();
    }
  } catch (e) {
    console.error('Marketing choice not saved', e?.message);
  }
}

// For a query with users as u: 'yes', 'no', 'unsubscribed' or 'not asked'. Only 'yes' may be emailed.
export const MARKETING_SQL = `CASE
    WHEN EXISTS (SELECT 1 FROM email_suppressions x WHERE x.email = u.email COLLATE NOCASE) THEN 'unsubscribed'
    ELSE COALESCE((SELECT m.choice FROM marketing_choices m WHERE m.user_id = u.id), 'not asked') END`;
