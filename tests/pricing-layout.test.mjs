import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('pricing cards and comparison fit phones and desktops', async t => {
  const { existsSync, mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { execFileSync } = await import('node:child_process');
  const { pathToFileURL } = await import('node:url');
  const { tmpdir } = await import('node:os');
  const chrome = '/usr/bin/google-chrome';
  if (!existsSync(chrome)) return t.skip('Chrome unavailable');
  const dir = mkdtempSync(tmpdir() + '/wn-plans-');
  try {
    const read = path => readFileSync(path, 'utf8');
    const styles = [...read('pricing.html').matchAll(/href="\/wellnest-website\/(assets\/[^"?]+\.css)/g)]
      .map(([,p]) => '<link rel="stylesheet" href="' + pathToFileURL(p).href + '">').join('');
    const main = read('pricing.html').split('<main id="wp-main">')[1].split('</main>')[0];
    const boost = read('assets/wn-landing-boost-20261211.js').replace('location.pathname', '"/pricing"');
    const fixture = `<!doctype html>${styles}<div id="root"><div class="hb-site wp-pricing pricing-page">
      <main id="wp-main">${main}</main></div></div>
      <script>${read('assets/wn-pricing-20261202a.js')}</script><script>${boost}</script>`;
    const check = `<script>
      const errors = [];
      for (const w of [320,390,768,801,1024,1440]) {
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
          for (const sel of ['.pricing-intro','.wn-free-plan','.pricing-grid','.featured .plan-cta','.plan-card:not(.featured) .plan-cta','.wn-plan-comparison-scroll']) {
            const el = d.querySelector(sel);
            if (!el?.offsetWidth || el.scrollWidth > el.clientWidth+1 || el.getBoundingClientRect().right > +frame.width+1)
              errors.push(frame.width + sel);
          }
          const rect = s => d.querySelector(s).getBoundingClientRect();
          const intro = rect('.pricing-intro'), free = rect('.wn-free-plan');
          if (intro.right > free.left + 1 && intro.bottom > free.top + 1) errors.push(frame.width + ' overlap');
          if (free.bottom > rect('.pricing-grid').top) errors.push(frame.width + ' grid');
        }
        document.body.textContent = errors.join(' ') || 'pricing fits';
      };
    </script>`;
    writeFileSync(dir + '/test.html', '<!doctype html><body>' + check);
    const out = execFileSync(chrome, ['--headless','--disable-gpu','--no-first-run','--hide-scrollbars',
      '--user-data-dir=' + dir, '--virtual-time-budget=6000','--dump-dom',pathToFileURL(dir + '/test.html').href],
      {encoding:'utf8',timeout:30000,maxBuffer:4000000});
    assert.ok(out.includes('<body>pricing fits</body>'), out.slice(-350));
  } finally { rmSync(dir, {recursive:true,force:true}); }
});
