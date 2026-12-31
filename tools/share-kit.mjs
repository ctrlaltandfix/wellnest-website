// This component is emitted beside the existing FreeTools view. p, R and Pe
// are that bundle's React, JSX runtime and share icon, also used by Yv.
function WellNestKitShare() {
  const url = 'https://wellnest.services/free-tools';
  const [status, setStatus] = p.useState({});
  async function share() {
    setStatus({ pending: true });
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({
          title: 'WellNest free tools',
          text: 'Try these free tools and printable templates from WellNest. No account needed.',
          url,
        });
        setStatus({ text: 'Sharing options opened.' });
        return;
      }
      if (typeof navigator.clipboard?.writeText === 'function') {
        await navigator.clipboard.writeText(url);
        setStatus({ text: 'Link copied. Paste it into a message.' });
        return;
      }
    } catch (error) {
      if (error?.name === 'AbortError') {
        setStatus({});
        return;
      }
    }
    setStatus({ text: 'Select and copy this link.', manual: true });
  }
  return R.jsxs('div', { className: 'wn-resource-share', children: [
    R.jsxs('button', {
      type: 'button', className: 'wn-tool-secondary', onClick: share, disabled: !!status.pending,
      children: [R.jsx(Pe, { size: 16, 'aria-hidden': 'true' }), 'Share free tools'],
    }),
    R.jsx('span', { role: 'status', children: status.text }),
    status.manual && R.jsx('input', {
      'aria-label': 'Free tools link', readOnly: true, value: url,
      onFocus: e => e.currentTarget.select(), onClick: e => e.currentTarget.select(),
      style: { width: 'min(100%, 24rem)', minWidth: 0, padding: '10px', borderRadius: '8px', fontSize: '1rem', color: 'inherit', background: 'white', border: '1px solid currentColor' },
    }),
  ] });
}

function replaceOnce(text, before, after) {
  const at = text.indexOf(before);
  if (at < 0 || at !== text.lastIndexOf(before)) throw Error('Free tools share template changed near ' + before.slice(0, 60));
  return text.replace(before, () => after);
}

export function shareKit(text, file) {
  if (/^free-tools(?:\/index)?\.html$/.test(file)) {
    return replaceOnce(text, 'Share this free resource</button>', 'Share free tools</button>');
  }
  if (!/^assets\/index-calendar-[^/]+\.js$/.test(file)) return text;
  // Replace only the kit button. Keep the blank medication list's share flow.
  const view = 'function Zv(){return(0,R.jsx)(Uv,{pageName:`FreeTools`';
  const original = '(0,R.jsx)(Yv,{path:`/free-tools.html`,title:`Free health tracking tools and templates | WellNest`})';
  text = replaceOnce(text, view, WellNestKitShare.toString() + '\n' + view);
  return replaceOnce(text, original, '(0,R.jsx)(WellNestKitShare,{})');
}
