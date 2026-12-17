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
#homebeta #wn-founder {
  background: #eaf2ec;
  padding: clamp(16px, 1.2vw, 22px) 0;
  scroll-margin-top: 96px;
}
#homebeta #wn-founder .wn-founder-card {
  box-sizing: border-box;
  width: min(100% - clamp(3rem, 9vw, 12rem), 120rem);
  margin-inline: auto;
  display: grid;
  grid-template-columns: 21% minmax(0, 1fr) 30%;
  grid-template-areas: "portrait title quote" "portrait story quote";
  align-items: center;
  gap: 16px clamp(24px, 2.6vw, 50px);
  padding: clamp(24px, 2.35vw, 40px);
  overflow: hidden;
  border-radius: clamp(20px, 2.4vw, 30px);
  border: 1px solid #18573830;
  background: radial-gradient(ellipse at 0 0, #dcfa97ad, transparent 48%),
    linear-gradient(120deg, #eefbe3, #f7fff4 44%, #d6f0df);
  color: #103b30;
}
#wn-founder .wn-founder-portrait {
  grid-area: portrait;
  position: relative;
  width: 76%;
  max-width: 264px;
  aspect-ratio: 1;
  justify-self: center;
}
.wn-founder-orbits { position: absolute; width: 152%; height: 124%; inset: -12% -26%; }
.wn-founder-portrait img {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  box-sizing: border-box;
  border-radius: 50%;
  border: clamp(4px, .48vw, 8px) solid #fff;
  box-shadow: 0 3px 0 #76c79b, 0 14px 28px #19593930;
}
.wn-founder-heart {
  position: absolute;
  width: 30%;
  bottom: 0;
  right: 0;
  filter: drop-shadow(0 4px 4px #103b302e);
}
.wn-founder-heading {
  grid-area: title;
  align-self: end;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 18px;
}
#homebeta #wn-founder-title {
  margin: 0;
  font-size: clamp(36px, 3.35vw, 60px);
  line-height: 1.04;
  color: #103b30;
}
#homebeta #wn-founder-title em { color: #1b7450; }
.wn-founder-byline { color: #205e46; font-size: clamp(14px, 1vw, 17px); font-weight: 700; }
.wn-founder-text { grid-area: story; align-self: start; }
#wn-founder .wn-founder-text p {
  margin: 0;
  font-size: clamp(16px, 1.12vw, 20px);
  line-height: 1.55;
  color: #34584a;
  text-wrap: pretty;
}
#wn-founder .wn-founder-text p + p { margin-top: .75em; }
#wn-founder .wn-founder-quote {
  grid-area: quote;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  margin: 0;
  padding: clamp(22px, 2vw, 38px);
  border-radius: 20px;
  background: radial-gradient(ellipse at 20% 0, #287859, transparent 72%), linear-gradient(125deg, #114539, #092b25);
  color: #f7fff3;
  font-size: clamp(21px, 1.55vw, 30px);
  font-weight: 600;
  letter-spacing: -.025em;
  line-height: 1.23;
  text-wrap: pretty;
}
.wn-founder-quote svg { width: 1.6em; flex: none; fill: #dcfa97; }
.wn-founder-quote strong { font-weight: 800; }
.wn-founder-quote strong span { color: #dcfa97; }
@media (max-width: 1100px) {
  #homebeta #wn-founder .wn-founder-card {
    grid-template-columns: 24% minmax(0, 1fr);
    grid-template-areas: "portrait title" "portrait story" "quote quote";
  }
  #wn-founder .wn-founder-quote { flex-direction: row; align-items: center; gap: 20px; }
}
@media (max-width: 1024px) {
  #homebeta #wn-founder .wn-founder-card { width: calc(100% - 24px); }
}
@media (max-width: 700px) {
  #homebeta #wn-founder .wn-founder-card {
    grid-template-columns: clamp(78px, 22vw, 112px) minmax(0, 1fr);
    grid-template-areas: "portrait title" "story story" "quote quote";
    padding: clamp(16px, 4.5vw, 24px);
    gap: 18px;
  }
  #wn-founder .wn-founder-portrait { width: 90%; }
  .wn-founder-heading { align-self: center; flex-direction: column; align-items: start; gap: 5px; }
  #homebeta #wn-founder-title { font-size: clamp(30px, 8.5vw, 42px); }
  #wn-founder .wn-founder-quote {
    align-items: start;
    font-size: 19px;
    padding: 18px;
    gap: 12px;
    border-radius: 15px;
  }
  .wn-founder-quote svg { width: 1.2em; }
}
#homebeta .hb-night-section:has(+ #wn-founder) { margin-bottom: 0 !important; }
.wn-ribbon-section { padding-top: 56px !important; }
@media (max-width: 760px) { .wn-ribbon-section { padding-top: 40px !important; } }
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
    section.innerHTML = `<article class="wn-founder-card">
  <div class="wn-founder-portrait">
    <svg class="wn-founder-orbits" viewBox="0 0 380 310" aria-hidden="true" focusable="false">
      <g transform="rotate(-23 190 155)" stroke="#278358" stroke-opacity=".32" stroke-width="1.5" fill="none">
        <ellipse cx="190" cy="155" rx="192" ry="112"/>
        <ellipse cx="190" cy="155" rx="175" ry="99"/>
      </g>
      <path fill="#237558" d="M55 55q2 19 20 20-18 2-20 20-2-18-20-20 18-1 20-20ZM324 138q1 12 13 13-12 1-13 13-1-12-13-13 12-1 13-13Z"/>
      <path fill="#79bc57" d="M75 239q2 14 15 15-13 1-15 15-1-14-15-15 14-1 15-15ZM305 29q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11Z"/>
    </svg>
    <img src="${IMG_BASE}/landing/founder-cg.webp" alt="Chris, founder of WellNest" width="480" height="480" loading="lazy" decoding="async">
    <svg class="wn-founder-heart" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <circle cx="40" cy="40" r="37" fill="#dcfa97" stroke="white" stroke-width="5"/>
      <path fill="#15563e" d="M40 61C34 56 17 45 17 33a13 13 0 0 1 23-8 13 13 0 0 1 23 8C63 45 46 56 40 61Z"/>
      <path d="M22 39h10l4-9 7 17 4-8h11" fill="none" stroke="#dcfa97" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
  <div class="wn-founder-heading">
    <h2 id="wn-founder-title">My <em>story</em></h2>
    <span class="wn-founder-byline">Chris · Founder, WellNest</span>
  </div>
  <div class="wn-founder-text">
    <p>WellNest began as CRPSense (created in 2023), a small app for keeping track of CRPS (Chronic Pain &amp; Complex Regional Pain Syndrome). CRPSense grew into a place to record pain and flares, asthma, seizures, medications and appointments.</p>
    <p>I then created WellNest as I found myself finding it hard to remember what happened with my chronic illnesses (Asthma, Chronic Pain and Epilepsy) in between appointments, when it started and what helped.</p>
  </div>
  <blockquote class="wn-founder-quote">
    <svg viewBox="0 0 44 32" aria-hidden="true" focusable="false">
      <path d="M0 21C0 10 6 3 17 0l2 6c-6 2-9 5-10 9h2a8 8 0 1 1-2 16c-6 0-9-4-9-10Zm24 0C24 10 30 3 41 0l2 6c-6 2-9 5-10 9h2a8 8 0 1 1-2 16c-6 0-9-4-9-10Z"/>
    </svg>
    <span><strong>I created WellNest to be a calm, private place to keep track of my multiple chronic health conditions more easily, so I could spend <span>less time remembering what happened in between my medical appointments, and more time being understood by my medical care team.</span></strong></span>
  </blockquote>
</article>`;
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
