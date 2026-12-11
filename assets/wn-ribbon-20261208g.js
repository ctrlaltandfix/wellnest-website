// Landing page only: hovering the light blue ribbon beside the wellnest logo
// shows a small "What does the [ribbon] mean?" bubble. The ribbon and bubble
// link to a card further down the page explaining the ribbon.
(() => {
  if (window.__wnRibbon) return;
  window.__wnRibbon = true;
  const LANDING = ['/', '/index.html', '/wellnest-website/', '/wellnest-website/index.html'];
  const onLanding = () => LANDING.includes(location.pathname) && document.getElementById('homebeta');

  const RIBBON_PATH = 'M12 1.6c-3.4 0-5.3 2.7-5.3 5.7 0 2.7 1.6 5.8 3.3 8.6L3.6 27.4l3.8 2.7 4.6-8.8 4.6 8.8 3.8-2.7L14 15.9c1.7-2.8 3.3-5.9 3.3-8.6 0-3-1.9-5.7-5.3-5.7zm0 3.3c1.3 0 2 1.1 2 2.5 0 1.5-.9 3.5-2 5.4-1.1-1.9-2-3.9-2-5.4 0-1.4.7-2.5 2-2.5z';
  const ribbon = (className) =>
    `<svg class="${className}" viewBox="0 0 24 32" aria-hidden="true" focusable="false"><path fill="#9fd8f7" stroke="#4aa3d6" stroke-width="1.2" stroke-linejoin="round" d="${RIBBON_PATH}"/></svg>`;

  const CSS = `
.hb-header .hb-nav { position: relative; }
.wn-ribbon-hit {
  position: absolute; z-index: 5; display: block; border-radius: 8px;
  outline-offset: 2px; cursor: pointer; -webkit-tap-highlight-color: transparent;
}
.wn-ribbon-tip {
  position: absolute; top: 50%; left: calc(100% + 10px);
  display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
  padding: 8px 13px; border-radius: 999px;
  background: #ffffff; color: #12352b; border: 1px solid #cfe6f3;
  font: 600 13px/1.2 Geist, ui-sans-serif, system-ui, sans-serif; letter-spacing: -0.005em;
  box-shadow: 0 10px 28px rgba(7, 33, 25, 0.22);
  opacity: 0; visibility: hidden; pointer-events: none;
  transform: translate(-4px, -50%);
  transition: opacity .16s ease, transform .16s ease, visibility 0s linear .16s;
}
.wn-ribbon-tip::before {
  content: ""; position: absolute; left: -6px; top: 50%; width: 10px; height: 10px;
  background: #ffffff; border-left: 1px solid #cfe6f3; border-bottom: 1px solid #cfe6f3;
  transform: translateY(-50%) rotate(45deg); border-bottom-left-radius: 2px;
}
.wn-ribbon-tip::after { content: ""; position: absolute; top: 0; bottom: 0; left: -14px; width: 14px; }
.wn-ribbon-tip-icon { width: 11px; height: 15px; flex: none; transform: translateY(-1px); }
@media (hover: hover) { .wn-ribbon-hit:not(.is-done):hover .wn-ribbon-tip { opacity: 1; visibility: visible; pointer-events: auto; transform: translate(0, -50%); transition-delay: 0s; } }
.wn-ribbon-hit:not(.is-done):focus-visible .wn-ribbon-tip {
  opacity: 1; visibility: visible; pointer-events: auto;
  transform: translate(0, -50%); transition-delay: 0s;
}
.wn-ribbon-section { background: #eaf2ec; padding: 8px 0 56px; scroll-margin-top: 96px; }
.wn-ribbon-card {
  position: relative; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) auto;
  gap: 40px; align-items: center; padding: 44px 48px; border-radius: 28px;
  background: linear-gradient(135deg, #e3f2fb 0%, #f3f9fd 55%, #eaf5fb 100%);
  border: 1px solid #cfe6f3; color: #12352b;
}
.wn-ribbon-card .hb-kicker { color: #2f7fae; }
.wn-ribbon-card .hb-kicker-line { background: #4aa3d6; }
.wn-ribbon-card h2 {
  margin: 0 0 16px; color: #12352b;
  font-family: "Bricolage Grotesque", Geist, sans-serif; font-weight: 600;
  font-size: clamp(30px, 3.6vw, 46px); line-height: 1.04; letter-spacing: -0.035em;
}
.wn-ribbon-card h2 em { font-style: italic; color: #2f7fae; }
.wn-ribbon-card p { margin: 0 0 12px; max-width: 640px; font-size: 17px; line-height: 1.6; color: #3c5a51; }
.wn-ribbon-points { display: flex; flex-wrap: wrap; gap: 10px; margin: 22px 0 0; padding: 0; list-style: none; }
.wn-ribbon-points li {
  padding: 8px 14px; border-radius: 999px; background: #ffffff; border: 1px solid #cfe6f3;
  font-size: 14px; font-weight: 600; color: #1f5a74;
}
.wn-ribbon-art {
  position: relative; display: grid; place-items: center; width: 210px; height: 210px; border-radius: 50%;
  background: radial-gradient(circle at 50% 45%, #ffffff 0%, #ffffff 45%, rgba(255,255,255,0) 72%);
}
.wn-ribbon-art-icon { width: 104px; height: 139px; filter: drop-shadow(0 12px 18px rgba(47, 127, 174, 0.25)); }
.wn-ribbon-note { margin-top: 18px !important; font-size: 13px !important; color: #5d7870 !important; }
@media (max-width: 760px) {
  .wn-ribbon-section { padding: 4px 0 40px; scroll-margin-top: 84px; }
  .wn-ribbon-card { grid-template-columns: 1fr; gap: 8px; padding: 30px 24px; border-radius: 22px; }
  .wn-ribbon-art { order: -1; width: 120px; height: 120px; justify-self: start; }
  .wn-ribbon-art-icon { width: 58px; height: 78px; }
  .wn-ribbon-card p { font-size: 16px; }
}
.wn-founder-section { background: #eaf2ec; padding: 8px 0 20px; scroll-margin-top: 96px; }
.wn-founder-card {
  display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 44px; align-items: center;
  padding: 40px 48px; border-radius: 28px; background: #ffffff; border: 1px solid #d5e6da; color: #12352b;
}
.wn-founder-photo {
  width: 190px; height: 190px; border-radius: 50%; padding: 6px; flex: none;
  background: linear-gradient(140deg, #9fd8f7, #d8fb96);
  box-shadow: 0 14px 34px rgba(18, 53, 43, 0.14);
}
.wn-founder-photo img { display: block; width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 4px solid #ffffff; box-sizing: border-box; }
.wn-founder-name { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: 0 0 14px; }
.wn-founder-name strong { font-family: "Bricolage Grotesque", Geist, sans-serif; font-size: clamp(30px, 3.4vw, 42px); font-weight: 600; letter-spacing: -0.03em; line-height: 1; }
.wn-founder-name span { padding: 6px 12px; border-radius: 999px; background: #eaf2ec; color: #1d5a44; font-size: 13px; font-weight: 700; letter-spacing: 0.02em; }
.wn-founder-card p { margin: 0 0 12px; max-width: 720px; font-size: 17px; line-height: 1.6; color: #3c5a51; }
.wn-founder-card p:last-child { margin-bottom: 0; }
#homebeta .hb-night-section:has(+ #wn-founder) { margin-bottom: 0 !important; }
.wn-ribbon-section { padding-top: 56px !important; }
@media (max-width: 760px) { .wn-ribbon-section { padding-top: 40px !important; } }
@media (max-width: 760px) {
  .wn-founder-section { padding: 4px 0 16px; }
  .wn-founder-card { grid-template-columns: 1fr; gap: 20px; padding: 30px 24px; border-radius: 22px; }
  .wn-founder-photo { width: 132px; height: 132px; padding: 5px; }
  .wn-founder-card p { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) { .wn-ribbon-tip { transition: none; } }
`;

  const buildCard = () => {
    const section = document.createElement('section');
    section.id = 'wn-ribbon';
    section.className = 'wn-ribbon-section';
    section.setAttribute('aria-labelledby', 'wn-ribbon-title');
    section.innerHTML = `<div class="hb-container"><article class="wn-ribbon-card">
<div class="wn-ribbon-copy">
<h2 id="wn-ribbon-title">A small ribbon for <em>an ongoing story.</em></h2>
<p>Awareness ribbon guides list light blue for chronic illness: conditions that stay with you for months or years, and that the people around you often can’t see.</p>
<p>We wear it beside our name for everyone living with a chronic health condition, and for the carers and clinicians who walk alongside them. It’s a quiet reminder that what you manage every day is real, and that you don’t have to manage it alone.</p>
<ul class="wn-ribbon-points"><li>Ongoing, not one-off</li><li>Often invisible</li><li>You’re not on your own</li></ul>
<p class="wn-ribbon-note">Light blue is also worn for other causes, including Addison’s disease, Graves’ disease, lymphoedema and prostate cancer.</p>
</div>
<div class="wn-ribbon-art" aria-hidden="true">${ribbon('wn-ribbon-art-icon')}</div>
</article></div>`;
    return section;
  };

  const IMG_BASE = location.pathname.startsWith('/wellnest-website/') ? '/wellnest-website' : '';
  const buildFounder = () => {
    const section = document.createElement('section');
    section.id = 'wn-founder';
    section.className = 'wn-founder-section';
    section.setAttribute('aria-labelledby', 'wn-founder-title');
    section.innerHTML = `<div class="hb-container"><article class="wn-founder-card">
<div class="wn-founder-photo"><img src="${IMG_BASE}/landing/founder-cg.webp" alt="Chris, founder of WellNest" width="480" height="480" loading="lazy" decoding="async"></div>
<div class="wn-founder-copy">
<h2 class="wn-founder-name" id="wn-founder-title"><strong>My story</strong><span>Chris · Founder, WellNest</span></h2>
<p>WellNest began as CRPSense, a small app for keeping track of CRPS. It grew into a home for the everyday details of chronic health: pain and flares, asthma, seizures, medications and appointments.</p>
<p>I built it because so much of living with an ongoing condition is remembering: what happened, when it started and what helped, by the time you’re sitting in front of your doctor. WellNest is the calm, private place to keep it all, so you can spend less time remembering and more time being understood.</p>
</div>
</article></div>`;
    return section;
  };

  const buildHit = () => {
    const a = document.createElement('a');
    a.className = 'wn-ribbon-hit';
    a.href = '#wn-ribbon';
    a.setAttribute('aria-label', 'What does the light blue ribbon represent?');
    a.innerHTML = `<span class="wn-ribbon-tip" aria-hidden="true">What does ${ribbon('wn-ribbon-tip-icon')} represent?</span>`;
    a.addEventListener('click', (event) => {
      const card = document.getElementById('wn-ribbon');
      if (!card) return;
      event.preventDefault();
      a.blur();
      a.classList.add('is-done');
      card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', '#wn-ribbon');
    });
    a.addEventListener('mouseleave', () => a.classList.remove('is-done'));
    return a;
  };

  // Sit the link exactly over the ribbon, which is the brand link's ::after.
  const position = (hit, brand, nav) => {
    const after = getComputedStyle(brand, '::after');
    const w = parseFloat(after.width) || 21;
    const h = parseFloat(after.height) || 27;
    const b = brand.getBoundingClientRect();
    const n = nav.getBoundingClientRect();
    const right = b.right - (parseFloat(getComputedStyle(brand).paddingRight) || 0);
    const pad = 4;
    hit.style.left = `${right - w - pad - n.left}px`;
    hit.style.top = `${b.top + b.height / 2 - h / 2 + 1 - pad - n.top}px`;
    hit.style.width = `${w + pad * 2}px`;
    hit.style.height = `${h + pad * 2}px`;
  };

  let observer;
  const place = () => {
    const existing = document.querySelector('.wn-ribbon-hit');
    if (!onLanding()) { existing?.remove(); return; }
    if (!document.getElementById('wn-ribbon-style')) {
      const style = document.createElement('style');
      style.id = 'wn-ribbon-style';
      style.textContent = CSS;
      document.head.append(style);
    }
    if (!document.getElementById('wn-ribbon')) {
      const questions = document.querySelector('#homebeta .hb-questions');
      const anchor = document.getElementById('hb-conditions');
      if (questions) questions.before(buildCard());
      else if (anchor) anchor.after(buildCard());
    }
    if (!document.getElementById('wn-founder')) {
      (document.getElementById('hb-how') || document.getElementById('wn-ribbon'))?.before(buildFounder());
    }
    const brand = document.querySelector('.hb-header .hb-brand');
    const nav = brand?.parentElement;
    if (!brand || !nav) return;
    let hit = nav.querySelector(':scope > .wn-ribbon-hit');
    if (!hit) {
      hit = buildHit();
      nav.append(hit);
      observer?.disconnect();
      observer = new ResizeObserver(() => position(hit, brand, nav));
      observer.observe(brand);
      observer.observe(nav);
    }
    position(hit, brand, nav);
  };

  let queued = false;
  const schedule = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; place(); }); };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('resize', schedule);
  document.fonts?.ready.then(place);
  place();
  if (location.hash === '#wn-ribbon') setTimeout(() => document.getElementById('wn-ribbon')?.scrollIntoView(), 400);
})();
