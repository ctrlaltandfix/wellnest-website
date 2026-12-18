// The hero cards bundle has its own React runtime. Mount its player in an
// isolated root, sharing the same module URL as the landing page loader.
function mount(host, { Player, Expanded, React, runtime, dom, slides, cards }) {
  const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = cards.find(card => card.id === 'wn-tour-card').css + `
    :host { display:block; min-width:0 }
    .wn-cc-root { color:var(--foreground); font-family:var(--font-body); }
    .wn-cc-root > .tour { width:100%; min-width:0 }
    .tour > * { min-width:0 }
    .tour-controls { flex-wrap:wrap }
    @media(max-width:960px) {
      .wn-cc-root > .tour { grid-template-columns:minmax(0,1fr) }
    }
  `;
  const container = document.createElement('div');
  container.className = 'wn-cc-root';
  shadow.replaceChildren(style, container);
  const root = dom.createRoot(container);
  const fold = host.closest('.wn-tour-fold');
  const features = fold.closest('#homebeta').querySelector('.wn-feature-list');

  function Inline() {
    const [active, setActive] = React.useState(0);
    const [expanded, expand] = React.useState(false);
    const [preview, restart] = React.useState(0);
    React.useLayoutEffect(() => {
      function select(event) {
        if (event.defaultPrevented || event.button !== 0 || event.altKey ||
            event.ctrlKey || event.metaKey || event.shiftKey) return;
        const link = event.target.closest('a[data-screen]');
        if (!link) return;
        const index = slides.findIndex(slide => slide.id === link.dataset.screen);
        if (index < 0) return;
        event.preventDefault();
        fold.open = true;
        setActive(index);
        restart(count => count + 1);
      }
      features?.addEventListener('click', select);
      return () => features?.removeEventListener('click', select);
    }, []);
    React.useLayoutEffect(() => {
      if (!preview) return;
      shadow.querySelector('[role="tab"][aria-selected="true"]')?.focus({ preventScroll: true });
      fold.scrollIntoView({ block: 'start', behavior: 'instant' });
    }, [preview]);
    return runtime.jsxs(runtime.Fragment, { children: [
      runtime.jsx(Player, { active, setActive, paused: preview > 0,
        covered: expanded, onExpand: () => expand(true) }, preview),
      expanded && runtime.jsx(Expanded, { active, setActive, onClose: () => expand(false) }),
    ] });
  }
  root.render(runtime.jsx(Inline, {}));
  return () => root.unmount();
}

export function createProductTour({ jsx }, { useEffect, useRef }) {
  return function ProductTour({ inline = false } = {}) {
    const ref = useRef(null);
    useEffect(() => {
      const host = ref.current;
      let dispose;
      import('./wn-landing-cards-20261212b.js?v=inline').then(cards => {
        if (host.isConnected) dispose = mount(host, cards);
      }).catch(error => console.error('Unable to load the inline product tour', error));
      return () => dispose?.();
    }, []);
    return jsx(inline ? 'div' : 'section', {
      ref, id: 'hb-product-tour', role: 'region', 'aria-label': 'Take a look inside the app',
      children: jsx('a', { href: '/landing/product-tour/dashboard.webp', children: 'View the dashboard screenshot' }),
    });
  };
}
