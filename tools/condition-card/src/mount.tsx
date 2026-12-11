// Mounts the WellNest condition-tracking card on the landing page in place of the
// "Track each condition in detail" feature card. Rendered inside a shadow root so
// its Tailwind styles cannot affect (or be affected by) the rest of the page.
import { createRoot } from "react-dom/client";
import { ConditionTrackingCard } from "./ConditionTrackingCard";
import css from "./condition-card.css?inline";

const base = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "";

function mount() {
  const old = document.querySelector<HTMLElement>("#homebeta #hb-features .hb-card-mint");
  if (!old || document.getElementById("wn-condition-card")) return;
  const host = document.createElement("div");
  host.id = "wn-condition-card";
  host.style.gridColumn = "1 / -1";
  host.style.minWidth = "0";
  old.before(host);
  old.style.display = "none";
  old.setAttribute("data-wn-replaced", "1");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = css + "\n.wn-cc-root{color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}";
  const root = document.createElement("div");
  root.className = "wn-cc-root";
  shadow.append(style, root);
  createRoot(root).render(
    <ConditionTrackingCard onPreview={() => { location.href = base + "/chronic-pain-diary"; }} />
  );
}

new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
mount();
