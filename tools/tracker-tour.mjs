// The tracker uses the shared player in its own shadow root. Leave the
// homepage player and the expanded dialog's layout intact.
const styles = `
:host(#wn-tracker-tour) {
  padding: 0 !important;
  background: transparent !important;
  border-radius: 24px !important;
  box-shadow: 0 0 0 5px #ffffff24, 0 18px 44px -12px #052c26a8 !important;
}
.wn-cc-root { container-type: inline-size; }
.wn-cc-root > .tour:not([data-expanded=true]) {
  --inset: clamp(12px, 3cqw, 20px);
  height: auto;
  padding: var(--inset);
  gap: 0 14px;
  grid-template-columns: clamp(142px, 27cqw, 166px) minmax(0,1fr);
  grid-template-areas: "intro intro" "tabs screen" "tabs player";
  grid-template-rows: auto auto 1fr;
  border-radius: 24px;
  border: 1px solid #ffffffb3;
  background: radial-gradient(ellipse 68% 38% at 96% 0%, #def8bb, transparent), linear-gradient(150deg,#fffef8,#edf8ef);
  font-family: var(--cp-display, sans-serif);
  & header { padding: 3px 3px var(--inset); }
  & .tour-art { display: block; width: 23%; max-width: 130px; top: 43%; }
  & .tour-kicker { font-size: 11px; letter-spacing: .13em; }
  & h2 { font-size: clamp(23px, 6cqw, 34px); margin: 6px 0; }
  & header p { max-width: 76%; font-size: 14px; line-height: 1.4; }
  & .tour-tabs {
    display: grid;
    grid-template-columns: minmax(0,1fr);
    grid-auto-rows: 1fr;
    gap: 3px;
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
    gap: 8px;
    padding: 0 9px;
    font-size: clamp(13px, 2.25cqw, 14px);
    min-height: 38px;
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
  & .tour-stage { border-radius: 12px; }
  & .tour-player {
    display: flex;
    flex-direction: column;
    padding: 15px;
    background: linear-gradient(#0c332a, #114535);
    border-radius: 0 0 18px 18px;
  }
  & .tour-title { gap: 7px; }
  & .tour-title h3 { font-size: clamp(18px, 3.6cqw, 22px); text-wrap: balance; }
  & .tour-title output { padding: 4px 7px; font-size: 12px; }
  & .tour-player p { font-size: 14px; min-height: 2.8em; margin: 6px 0 0; line-height: 1.4; }
  & .tour-clock { margin: auto 0 10px; padding-top: 10px; }
  & .tour-clock [role=progressbar] { height: 5px; }
  & .tour-seconds { font-size: 12px; }
  & .tour-controls { display: grid; grid-template-columns: 40px 1fr 40px 40px; gap: 7px; }
  & .tour-controls button { min-width: 0; min-height: 40px; padding: 0; margin: 0; font-size: 14px; }
  & .tour-controls .tour-expand { width: 100%; }
  & .tour-expand span { display: none; }
}
@container (max-width: 479px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    grid-template-columns: minmax(0,1fr);
    grid-template-areas: "intro" "screen" "player" "tabs";
    grid-template-rows: auto auto auto auto;
    & .tour-tabs { margin-top: 12px; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 5px; }
    & .tour-tabs button { background: #ffffffac; border-color: #12493715; min-height: 42px; padding: 5px 7px; gap: 5px; }
    & .tour-tabs button:last-child { grid-column: 1/-1; justify-content: center; }
    & .tour-tabs [aria-selected=true] { background: #124937; }
    & .tour-player { padding: 12px; }
    & .tour-player p { min-height: 4.2em; }
    & header p { display: none; }
    & h2 { margin-bottom: 0; }
    & .tour-art { width: 20%; }
  }
}
@container (max-width: 320px) {
  .wn-cc-root > .tour:not([data-expanded=true]) {
    & .tour-tabs button { font-size: 12px; justify-content: center; padding-inline: 2px; }
    & .tour-tabs svg, & .tour-title svg, & .tour-play svg { display: none; }
    & .tour-controls { grid-template-columns: 36px 1fr 36px 36px; gap: 4px; }
    & .tour-controls button { font-size: 12px; }
  }
}
`;

export function trackerTour(bundle) {
  const mount = ', render: () => p.jsx(trackerTourSlot, {})';
  const navigation = 'se ? 1 : window.matchMedia("(max-width: 1320px)").matches ? 6 : 2';
  for (const marker of [mount, navigation]) {
    if (bundle.split(marker).length !== 2) throw Error('Check tracker tour binding: ' + marker);
  }
  // Measure the actual number of columns for the tracker, independent of viewport width.
  return bundle.replace(mount, () => ' + ' + JSON.stringify(styles) + mount)
    .replace(navigation, '!f && d.current.getRootNode().host?.id === "wn-tracker-tour" ? getComputedStyle(h.current).gridTemplateColumns.split(" ").length : ' + navigation);
}
