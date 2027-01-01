import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('account layouts fit phones and desktops and retain the recovery link', async t => {
  const { existsSync, mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { execFileSync } = await import('node:child_process');
  const { pathToFileURL } = await import('node:url');
  const { tmpdir } = await import('node:os');
  const chrome = ['/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
  if (!chrome) return t.skip('Chrome unavailable');
  const dir = mkdtempSync(tmpdir() + '/wn-account-');
  try {
    const read = path => readFileSync(path, 'utf8');
    const styles = [...read('index.html').matchAll(/href="\/wellnest-website\/(assets\/[^"?]+\.css)/g)]
      .map(([,p]) => '<link rel="stylesheet" href="' + pathToFileURL(p).href + '">').join('');
    const base = read('assets/signin-a7102026-calendar-20261107-wn2.js').split('var wnSigninCss=`')[1].split('`;')[0];
    const script = read('assets/wn-login-20261202a.js').replace('location.pathname', '"/signup"');
    const fixture = `<!doctype html><meta charset="utf-8">${styles}<style>${base}</style><div id="root"><div class="si-page">
      <nav class="si-container si-nav"></nav>
      <div class="si-container si-main"><section class="si-intro">
      <p class="si-display">Your health, <em>in one calm place.</em></p><p class="si-lead">Your health records</p>
      </section><div class="si-card"><div class="si-card-body">
      <h1 class="si-title">Create your account</h1>
      <p class="si-sub">Start tracking in a calm, private space.</p>
      <div class="si-providers"><button class="si-btn-outline">Continue with Google</button><p class="si-divider">Or use your email</p></div>
      <form class="si-form"><label class="si-field">Email<input type="email" class="si-input"></label>
      <label class="si-field">Password<input type="password" class="si-input"></label>
      <div class="si-password-tools"><span class="si-password-hint">Use at least 8 characters for your password.</span>
        <button type="button" class="si-link si-password-toggle">Show password</button></div>
      <button class="si-btn-primary"><span>Create account</span><span class="si-btn-circle"></span></button></form>
      <div class="si-links"><button class="si-link">Back to sign in</button></div>
      </div></div></div></div></div><script>${script}</script>`;
    const check = `<script>
      const errors = [];
      for (const w of [320,390,768,1024,1440]) {
        const frame = document.body.appendChild(document.createElement('iframe'));
        frame.width = w;
        frame.height = 5000;
        const doc = frame.contentDocument;
        doc.write(${JSON.stringify(fixture).replaceAll('<', '\\u003c')});
        doc.close();
      }
      window.onload = async () => {
        for (const frame of document.querySelectorAll('iframe')) {
          const d = frame.contentDocument;
          await d.fonts.ready;
          for (const sel of ['.si-main','.si-card','.wn-login-tabs','.si-input','.si-btn-primary','.si-btn-outline','.si-password-tools','.wn-login-marketing summary']) {
            const el = d.querySelector(sel);
            if (!el?.offsetWidth || el.scrollWidth > el.clientWidth+1 || el.getBoundingClientRect().right > +frame.width+1)
              errors.push(frame.width + sel);
          }
          const title = d.querySelector('.si-title');
          const back = d.querySelector('.si-links .si-link');
          const choice = d.querySelector('details.wn-login-marketing');
          if (!choice || choice.open || choice.querySelector('input:checked')) errors.push('default consent');
          const bottom = d.querySelector('.si-btn-primary').getBoundingClientRect().bottom;
          if (frame.width === '390' && bottom > 844) errors.push('form ends at ' + bottom);
          if (+frame.width <= 768 && d.querySelector('.si-intro').offsetHeight) errors.push('intro');
          choice.querySelector('summary').click();
          if (!choice.open || choice.scrollWidth > choice.clientWidth + 1) errors.push('optional email choice overflows');
          choice.querySelector('input[value=no]').click();
          choice.querySelector('summary').click();
          if (choice.open || !choice.querySelector('summary').textContent.includes('No')) errors.push('choice lost');
          if (back.offsetWidth || !d.querySelector('[data-mode="signup"][aria-selected="true"]')) errors.push('signup');
          back.onclick = () => { title.textContent = 'Welcome back'; back.textContent = 'Create an account'; };
          d.querySelector('[data-mode="login"]').click();
          await Promise.resolve();
          if (!d.querySelector('[data-mode="login"][aria-selected="true"]') || d.querySelector('.wn-login-marketing')) errors.push('login');
          title.textContent = 'Reset your password';
          back.textContent = 'Back to sign in';
          await Promise.resolve();
          if (!back.offsetWidth || d.querySelector('.wn-login-tabs')) errors.push('reset');
        }
        document.body.textContent = errors.join(' ') || 'account fits';
      };
    </script>`;
    writeFileSync(dir + '/test.html', '<!doctype html><body>' + check);
    const out = execFileSync(chrome, ['--headless','--disable-gpu','--no-first-run','--hide-scrollbars',
      '--user-data-dir=' + dir, '--virtual-time-budget=6000','--dump-dom',pathToFileURL(dir + '/test.html').href],
      {encoding:'utf8',timeout:90000,maxBuffer:4000000});
    assert.ok(out.includes('<body>account fits</body>'), out.slice(-350));
  } finally { rmSync(dir, {recursive:true,force:true,maxRetries:10,retryDelay:200}); }
});
