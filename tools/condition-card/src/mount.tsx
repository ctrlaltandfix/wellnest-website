// Mounts the supplied React cards on the landing page in place of the original
// feature cards. Each renders inside its own shadow root so its Tailwind styles
// cannot affect (or be affected by) the rest of the page.
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { ConditionTrackingCard } from "./ConditionTrackingCard";
import { RecordsCard } from "./records/components/RecordsCard";
import { EverydayCareCard } from "./records/components/EverydayCareCard";
import { AppointmentCard } from "./appointment/AppointmentCard";
import appointmentCss from "./appointment/appointment.css?inline";
import { TourSlot } from "./tour/TourSlot";
import tourTheme from "./tour/theme.css?inline";
import tourExtra from "./tour/ProductTourGallery.css?inline";
import conditionCss from "./condition-card.css?inline";
import recordsTheme from "./records/theme.css?inline";
import recordsExtra from "./records/components/RecordsAndCareCards.css?inline";
const recordsCss = recordsTheme + "\n" + recordsExtra;

const base = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "";
const goPreview = () => { location.href = base + "/chronic-pain-diary"; };

type Slot = { selector: string; id: string; css: string; full?: boolean; render: () => ReactNode };
const slots: Slot[] = [
  { selector: "#hb-features .hb-card-mint", id: "wn-condition-card", css: conditionCss, full: true, render: () => <ConditionTrackingCard onPreview={goPreview} /> },
  { selector: "#hb-features .hb-card-lilac", id: "wn-records-card", css: recordsCss, render: () => <RecordsCard /> },
  { selector: "#hb-features .hb-card-peach", id: "wn-care-card", css: recordsCss, render: () => <EverydayCareCard onPreview={goPreview} /> },
  { selector: ".hb-night-section .hb-night-layout", id: "wn-appointment-card", css: appointmentCss, render: () => <AppointmentCard base={base} /> },
  { selector: "section.hb-product-tour .wn-tour", id: "wn-tour-card", css: tourTheme + "\n" + tourExtra, render: () => <TourSlot /> },
];

function mountSlot(slot: Slot) {
  const old = document.querySelector<HTMLElement>(`#homebeta ${slot.selector}`);
  if (!old || document.getElementById(slot.id)) return;
  const host = document.createElement("div");
  host.id = slot.id;
  host.className = "wn-react-card";
  host.style.minWidth = "0";
  if (slot.full) host.style.gridColumn = "1 / -1";
  // Keep the tracker after the two smaller cards in both reading and tab order.
  if (slot.id === "wn-condition-card") old.parentElement!.append(host);
  else old.before(host);
  old.style.display = "none";
  old.setAttribute("data-wn-replaced", "1");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = slot.css + "\n.wn-cc-root{height:100%;color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}\n.wn-cc-root>*{height:100%;}";
  const root = document.createElement("div");
  root.className = "wn-cc-root";
  shadow.append(style, root);
  createRoot(root).render(slot.render());
}

const mount = () => slots.forEach(mountSlot);
new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
mount();
