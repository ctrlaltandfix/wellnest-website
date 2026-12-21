// The tracker uses the shared player in its own shadow root. Leave the
// homepage player and the expanded dialog's layout intact.
const styles = `
:host(#wn-tracker-tour) {
  padding: 0 !important;
  background: transparent !important;
  border-radius: 24px !important;
  box-shadow: 0 0 0 5px #ffffff24, 0 18px 44px -12px #052c26a8 !important;
}
.wn-cc-root { container: tracker / inline-size; }
.wn-cc-root > .tour:not([data-expanded=true]) {
  --inset: clamp(10px, 2.6cqw, 16px);
  height: auto;
  padding: var(--inset);
  gap: 0 clamp(8px, 2cqw, 12px);
  grid-template-columns: clamp(116px, 28cqw, 172px) minmax(0,1fr);
  grid-template-areas: "intro intro" "tabs screen" "tabs player";
  grid-template-rows: auto 1fr auto;
  border-radius: 24px;
  border: 1px solid #ffffffb3;
  background: radial-gradient(ellipse 68% 38% at 96% 0%, #def8bb, transparent), linear-gradient(150deg,#fffef8,#edf8ef);
  font-family: var(--cp-display, sans-serif);
  & header { padding: 3px 3px var(--inset); }
  & .tour-art { display: block; width: 21%; max-width: 112px; top: 43%; }
  & .tour-kicker { font-size: 11px; letter-spacing: .13em; }
  & h2 { font-size: clamp(21px, 5.6cqw, 30px); margin: 4px 0 0; }
  & header p { display: none; }
  & .tour-tabs {
    display: grid;
    grid-template-columns: minmax(0,1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
    overflow: visible;
    margin: 0;
    padding: 0;
  }
  & .tour-tabs button {
    grid-column: auto;
    justify-content: flex-start;
    border-radius: 11px;
    background: transparent;
    color: #294e42;
    border: 1px solid transparent;
    gap: 6px;
    padding: 0 6px;
    font-size: clamp(13px, 2.25cqw, 14px);
    min-height: 32px;
    letter-spacing: -.015em;
    white-space: normal;
    text-align: left;
    line-height: 1.15;
  }
  & .tour-tabs svg { width: 17px; height: 17px; }
  & .tour-tabs button:not([aria-selected=true]):hover { background: #dcefe0; }
  & .tour-tabs [aria-selected=true] { color: #fff; background: #124937; box-shadow: 0 3px 8px #123c3021; }
  & .tour-tabs [aria-selected=true]::after { display: none; }
  & .tour-view {
    padding: 7px 7px 0;
    background: #0c332a;
    border-radius: 18px 18px 0 0;
    min-height: 0;
    box-shadow: none;
  }
  /* Limit the image by its width so the full 1440 × 1335 frame stays visible. */
  & .tour-stage { max-width: clamp(280px, 46svh, 360px); border-radius: 12px; }
  & .tour-player {
    display: flex;
    flex-direction: column;
    padding: 12px;
    background: linear-gradient(#0c332a, #114535);
    border-radius: 0 0 18px 18px;
  }
  & .tour-title { gap: 7px; }
  & .tour-title h3 { font-size: clamp(18px, 3.6cqw, 22px); text-wrap: balance; }
  & .tour-title output { padding: 4px 7px; font-size: 12px; }
  & .tour-player p { font-size: 14px; min-height: 2.7em; margin: 4px 0 0; line-height: 1.35; }
  & .tour-clock { margin: 8px 0; }
  & .tour-clock [role=progressbar] { height: 5px; }
  & .tour-seconds { font-size: 12px; }
  & .tour-controls { display: grid; grid-template-columns: 40px 1fr 40px 40px; gap: 7px; }
  & .tour-controls button { min-width: 0; min-height: 40px; padding: 0; margin: 0; font-size: 14px; }
  & .tour-controls .tour-expand { width: 100%; }
  & .tour-expand span { display: none; }
}
@container tracker (min-width: 540px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    --inset: clamp(16px, 3.2cqw, 26px);
    column-gap: clamp(14px, 2.8cqw, 22px);
    grid-template-columns: clamp(150px, 28cqw, 192px) minmax(0,1fr);
    & header { padding: 6px 5px var(--inset); }
    & .tour-art { max-width: 94px; top: 40%; }
    & .tour-tabs button { padding-inline: 10px; gap: 9px; line-height: 1.3; }
    & .tour-view { padding: 12px 12px 0; }
    & .tour-player { padding: 14px 16px 16px; }
    & .tour-player p { margin-top: 6px; min-height: 1.35em; }
    & .tour-clock { margin: 14px 0 12px; }
    & .tour-controls { gap: 10px; }
    & .tour-controls button { min-height: 42px; }
  }
}
@container tracker (540px <= width < 650px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    --inset: 16px;
    & header { padding-block: 3px 14px; }
    & .tour-stage { max-width: max(55.2cqw, 342px); }
    & .tour-clock { margin-block: 10px; }
    & .tour-player { padding: 12px 14px; }
  }
}
@container tracker (min-width: 650px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    & .tour-stage { max-width: max(55.2cqw, min(46svh, 404px)); }
    & .tour-tabs button { padding-inline: 14px; }
    & .tour-controls { grid-template-columns: 44px 1fr 44px 44px; gap: 12px; }
    & .tour-controls button { min-height: 44px; }
  }
}
@container tracker (max-width: 510px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    & .tour-tabs button { padding-inline: 4px; gap: 4px; font-size: 12.5px; }
    & .tour-tabs svg { width: 15px; height: 15px; }
    & .tour-player { padding: 10px; }
    & .tour-title { gap: 4px; }
    & .tour-title h3 { font-size: 17px; }
    & .tour-player p { font-size: 13px; }
    & .tour-controls { grid-template-columns: 36px 1fr 36px 36px; gap: 4px; }
    & .tour-controls button { font-size: 13px; }
  }
}
@container tracker (max-width: 430px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    & .tour-title svg, & .tour-play svg { display: none; }
    & .tour-title h3 { font-size: 16px; }
    & .tour-title output { font-size: 11px; padding-inline: 5px; }
  }
}
/* Reserve a third line for longer captions when the player is narrow. */
@container tracker (width < 292px) or (370px <= width <= 430px) {
  .wn-cc-root > .tour:not([data-expanded=true]) .tour-player p { min-height: 4.05em; }
}
/* Keep the player together. On phones the screen list scrolls independently. */
@container tracker (width < 370px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    grid-template-columns: minmax(0,1fr);
    grid-template-areas: "intro" "screen" "player" "tabs";
    grid-template-rows: repeat(4, auto);
    & .tour-tabs {
      display: flex;
      gap: 6px;
      margin: 6px -4px -4px;
      padding: 4px;
      overflow-x: auto;
      overscroll-behavior-inline: contain;
      scrollbar-width: thin;
    }
    & .tour-tabs button {
      flex: none;
      white-space: nowrap;
      min-height: 42px;
      padding: 0 10px;
      background: #ffffffac;
      border-color: #12493715;
    }
    & .tour-tabs [aria-selected=true] { background: #124937; }
    & .tour-art { width: 20%; }
  }
}
@container tracker (max-width: 280px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    & .tour-art { display: none; }
    & .tour-controls button { font-size: 12px; }
  }
}
`;

export function trackerTour(bundle) {
  const mount = ', render: () => p.jsx(trackerTourSlot, {})';
  const navigation = 're(f || W.matches)';
  for (const marker of [mount, navigation]) {
    if (bundle.split(marker).length !== 2) throw Error('Check tracker tour binding: ' + marker);
  }
  // The tracker always has a single row or column. Use the player's existing
  // one-step keyboard navigation and active-tab centring at any browser zoom.
  return bundle.replace(mount, () => ' + ' + JSON.stringify(styles) + mount)
    .replace(navigation, 're(f || W.matches || d.current?.getRootNode().host?.id === "wn-tracker-tour")');
}
