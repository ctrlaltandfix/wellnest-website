// Landing page product tour: a list of WellNest sections beside a browser-style
// window showing that section's screenshot. Advances every 6 seconds unless the
// visitor hovers, focuses, pauses it or prefers reduced motion.
const sections = [
  ['dashboard', 'Dashboard', 'Recent trends, daily care and upcoming appointments at a glance.', 'grid'],
  ['chronic-pain', 'Chronic Pain', 'Pain severity, locations, flare triggers and relief notes.', 'pulse'],
  ['asthma', 'Asthma', 'Peak flow readings, symptoms and your action plan together.', 'wind'],
  ['epilepsy', 'Epilepsy', 'Seizure events, warning signs, duration and recovery.', 'zap'],
  ['medications', 'Medications', 'Prescriptions, dose times, eScripts and refills.', 'pill'],
  ['appointments', 'Appointments', 'Upcoming visits, clinic locations and preparation notes.', 'calendar'],
  ['care-circle', 'Care Circle', 'Your care team and emergency contacts within reach.', 'users'],
  ['exercises', 'Exercises', 'Physiotherapy, movement, duration and intensity.', 'dumbbell'],
  ['reflection', 'Reflection', 'Journaling, reminders and guided breathing.', 'book'],
  ['expenses', 'Expenses', 'Healthcare costs, receipts and supporting documents.', 'wallet'],
  ['emergency-plan', 'Emergency Plan', 'Essential medical details and emergency contacts together.', 'shield'],
];

const ICONS = {
  grid: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M14 14h7v7h-7z', 'M3 14h7v7H3z'],
  pulse: ['M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z', 'M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27'],
  wind: ['M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2', 'M9.6 4.6A2 2 0 1 1 11 8H2', 'M12.6 19.4A2 2 0 1 0 14 16H2'],
  zap: ['M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z'],
  pill: ['m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z', 'm8.5 8.5 7 7'],
  calendar: ['M8 2v4', 'M16 2v4', 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M3 10h18'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  dumbbell: ['M14.4 14.4 9.6 9.6', 'M18.66 21.49a2 2 0 1 1-2.83-2.83l-1.77 1.77a2 2 0 1 1-2.83-2.83l6.37-6.36a2 2 0 1 1 2.83 2.83l-1.77 1.77a2 2 0 1 1 2.83 2.83z', 'm21.5 21.5-1.4-1.4', 'M3.9 3.9 2.5 2.5', 'M6.4 12.77a2 2 0 1 1-2.83-2.83l1.77-1.77a2 2 0 1 1-2.83-2.83l2.83-2.83a2 2 0 1 1 2.83 2.83l1.77-1.77a2 2 0 1 1 2.83 2.83z'],
  book: ['M12 7v14', 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z'],
  wallet: ['M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1', 'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4'],
  shield: ['M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z', 'M12 8v4', 'M12 16h.01'],
  open: ['M15 3h6v6', 'M10 14 21 3', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'],
  pause: ['M7 4h3v16H7z', 'M14 4h3v16h-3z'],
  play: ['M7 4l13 8-13 8z'],
};

const TOUR_DELAY = 6000;

export function createProductTour({ jsx, jsxs }, { useEffect, useRef, useState }) {
  const icon = (name, size = 18) => jsx('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
    children: ICONS[name].map((d, i) => jsx('path', { d }, i)),
  });

  return function ProductTour({ inline = false } = {}) {
    const [selected, setSelected] = useState(0);
    const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [pointerInside, setPointerInside] = useState(false);
    const [focusInside, setFocusInside] = useState(false);
    const [userPaused, setUserPaused] = useState(false);
    const playing = !reducedMotion && !userPaused && !pointerInside && !focusInside;
    const list = useRef(null);

    // Feature links are ordinary screenshot links before the app is ready.
    // Once mounted, show the requested screen in the existing tour and hold it.
    useEffect(() => {
      if (!inline) return;
      const row = list.current;
      const fold = row?.closest('.wn-tour-fold');
      const features = fold?.closest('#homebeta')?.querySelector('.wn-feature-list');
      if (!features) return;
      function preview(event) {
        if (event.defaultPrevented || event.button !== 0 ||
            event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const link = event.target.closest('a[data-screen]');
        if (!link) return;
        const index = sections.findIndex(([id]) => id === link.dataset.screen);
        const button = row.children[index];
        if (!button) return;
        event.preventDefault();
        fold.open = true;
        setUserPaused(true);
        setSelected(index);
        button.focus({ preventScroll: true });
        fold.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      features.addEventListener('click', preview);
      return () => features.removeEventListener('click', preview);
    }, [inline]);

    useEffect(() => {
      if (!playing) return;
      const timer = window.setTimeout(() => setSelected(index => (index + 1) % sections.length), TOUR_DELAY);
      return () => window.clearTimeout(timer);
    }, [playing, selected]);

    // Keep the active chip visible when the list scrolls sideways (phones).
    useEffect(() => {
      const row = list.current;
      const active = row && row.querySelector('[aria-pressed="true"]');
      if (!row || !active || row.scrollWidth <= row.clientWidth) return;
      const rowBounds = row.getBoundingClientRect();
      const activeBounds = active.getBoundingClientRect();
      if (activeBounds.left < rowBounds.left) row.scrollLeft += activeBounds.left - rowBounds.left - 12;
      else if (activeBounds.right > rowBounds.right) row.scrollLeft += activeBounds.right - rowBounds.right + 12;
    }, [selected]);

    const [slug, label, description] = sections[selected];
    const screenshot = '/wellnest-website/landing/product-tour/' + slug + '.webp';

    // The legacy card loader replaces section.hb-product-tour with a modal.
    // Keep the inline tour available inside the homepage disclosure.
    return jsx(inline ? 'div' : 'section', {
      role: inline ? 'region' : undefined,
      className: 'hb-product-tour',
      id: 'hb-product-tour',
      'aria-label': 'Explore WellNest without an account',
      children: jsx('div', {
        className: 'hb-container',
        children: jsxs('div', {
          className: playing ? 'wn-tour' : 'wn-tour is-paused',
          onMouseEnter: () => setPointerInside(true),
          onMouseLeave: () => setPointerInside(false),
          onFocus: () => setFocusInside(true),
          onBlur: event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusInside(false);
          },
          children: [
            jsxs('div', {
              className: 'wn-tour-side',
              children: [
                jsx('p', { className: 'wn-tour-eyebrow', children: 'Take a look inside' }),
                jsx('div', {
                  className: 'wn-tour-list',
                  ref: list,
                  role: 'group',
                  'aria-label': 'Choose a section to preview',
                  children: sections.map(([id, title, text, iconName], index) => {
                    const active = index === selected;
                    return jsxs('button', {
                      type: 'button',
                      className: active ? 'wn-tour-item is-active' : 'wn-tour-item',
                      'aria-pressed': active,
                      'aria-controls': 'hb-product-tour-preview',
                      onClick: () => setSelected(index),
                      children: [
                        jsx('span', { className: 'wn-tour-icon', children: icon(iconName) }),
                        jsxs('span', {
                          className: 'wn-tour-text',
                          children: [
                            jsx('span', { className: 'wn-tour-label', children: title }),
                            active && jsx('span', { className: 'wn-tour-desc', children: text }),
                          ],
                        }),
                        active && playing && jsx('span', { className: 'wn-tour-progress', 'aria-hidden': true, children: jsx('i', {}) }),
                      ],
                    }, id);
                  }),
                }),
              ],
            }),
            jsxs('figure', {
              id: 'hb-product-tour-preview',
              className: 'wn-tour-stage',
              children: [
                jsxs('div', {
                  className: 'wn-tour-window',
                  children: [
                    jsxs('div', {
                      className: 'wn-tour-chrome',
                      children: [
                        jsxs('span', { className: 'wn-tour-dots', 'aria-hidden': true, children: [jsx('i', {}), jsx('i', {}), jsx('i', {})] }),
                        jsxs('span', {
                          className: 'wn-tour-url',
                          'aria-hidden': true,
                          children: ['wellnest.services/', jsx('b', { children: slug })],
                        }),
                        jsxs('span', {
                          className: 'wn-tour-actions',
                          children: [
                            !reducedMotion && jsx('button', {
                              type: 'button',
                              className: 'wn-tour-action',
                              'aria-label': userPaused ? 'Play the tour' : 'Pause the tour',
                              title: userPaused ? 'Play' : 'Pause',
                              onClick: () => setUserPaused(paused => !paused),
                              children: icon(userPaused ? 'play' : 'pause', 15),
                            }),
                            jsx('a', {
                              className: 'wn-tour-action',
                              href: screenshot,
                              target: '_blank',
                              rel: 'noopener',
                              'aria-label': 'Open the full ' + label + ' screenshot in a new tab',
                              title: 'Open full screenshot',
                              children: icon('open', 15),
                            }),
                          ],
                        }),
                      ],
                    }),
                    jsx('div', {
                      className: 'wn-tour-shots',
                      children: sections.map(([id, title], index) => jsx('img', {
                        className: index === selected ? 'is-active' : undefined,
                        src: '/wellnest-website/landing/product-tour/' + id + '.webp',
                        alt: index === selected ? 'WellNest ' + title + ' screen' : '',
                        'aria-hidden': index !== selected,
                        loading: 'lazy',
                        decoding: 'async',
                        width: 1440,
                        height: 1335,
                      }, id)),
                    }),
                  ],
                }),
                jsxs('figcaption', {
                  className: 'wn-tour-caption',
                  'aria-live': playing ? 'off' : 'polite',
                  children: [jsx('strong', { children: label }), jsx('span', { children: description })],
                }),
              ],
            }),
          ],
        }),
      }),
    });
  };
}
