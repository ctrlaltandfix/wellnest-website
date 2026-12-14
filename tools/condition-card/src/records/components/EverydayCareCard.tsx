import { useEffect, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, FileText, Pill, Plus, ScanLine, Wallet } from "lucide-react";
import { CardArtwork } from "./CardArtwork";
import { useLandingReveal } from "../lib/landing-reveal";
type CareView = "medications" | "appointments" | "costs";

export function EverydayCareCard({ onPreview }: { onPreview: () => void }) {
  const reveal = useLandingReveal();
  const [careView, setCareView] = useState<CareView>("medications");
  const [doseTaken, setDoseTaken] = useState(false);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);

  // Cycle Medications -> Appointments -> Health costs every 5 seconds; pauses while
  // the pointer or keyboard focus is inside the card, or the tab is hidden.
  useEffect(() => {
    if (reducedMotion || paused || focusWithin) return;
    const timer = window.setTimeout(() => {
      if (document.visibilityState !== "visible") return;
      setCareView(current => current === "medications" ? "appointments" : current === "appointments" ? "costs" : "medications");
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [careView, reducedMotion, paused, focusWithin]);

  const handleCareKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const views: CareView[] = ["medications", "appointments", "costs"];
    const current = views.indexOf(careView);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % views.length;
    else if (event.key === "ArrowLeft") next = (current + views.length - 1) % views.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = views.length - 1;
    else return;
    event.preventDefault();
    setCareView(views[next]);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };
  return (
    <motion.article {...reveal}
        onPointerEnter={event => { if (event.pointerType !== "touch") setPaused(true); }}
        onPointerLeave={() => setPaused(false)}
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false); }}
        aria-labelledby="care-card-title" className="records-care-card care">
      <header>
        <CardArtwork kind="calendar"/>
        <h3 id="care-card-title">Medications, appointments <br/>and <span>health costs.</span></h3>
        <ul aria-label="Everyday care features">
          {["Daily routines", "eScripts & refills", "Exercise log"].map(item =>
            <li key={item}><Check aria-hidden="true"/>{item}</li>)}
        </ul>
      </header>
      <div className="demo">
        <div className="demo-heading">
          <h4>Your day at a glance</h4>
          <span>Example data only</span>
        </div>
        <div role="tablist" aria-label="Explore everyday care" onKeyDown={handleCareKeys} className="switcher">
          {(["medications", "appointments", "costs"] as const).map((view, i) =>
            <button key={view} id={`care-${view}-tab`} type="button" role="tab" tabIndex={careView === view ? 0 : -1}
              aria-selected={careView === view} aria-controls={`care-${view}-panel`} onClick={() => setCareView(view)}>
              {["Medications", "Appointments", "Health costs"][i]}
            </button>)}
        </div>
        <div className="care-panels">
          <div id="care-medications-panel" role="tabpanel" tabIndex={0} aria-labelledby="care-medications-tab" hidden={careView !== "medications"}>
            <div className="entry">
              <Pill aria-hidden="true"/>
              <div><strong>Daily medication</strong><p>As prescribed · 8:00 am</p></div>
              <button type="button" aria-label={doseTaken ? "Reset the example medication entry" : "Mark the example medication as taken"} aria-pressed={doseTaken} onClick={() => setDoseTaken(!doseTaken)}>
                {doseTaken ? <Check aria-hidden="true"/> : <Plus aria-hidden="true"/>}
              </button>
            </div>
            <div className="entry">
              <ScanLine aria-hidden="true"/>
              <div><strong>eScripts &amp; refills</strong><p>QR codes and refill notes, together.</p></div>
            </div>
            <p aria-live="polite"><Check aria-hidden="true"/>{doseTaken ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."}</p>
          </div>
          <div id="care-appointments-panel" role="tabpanel" tabIndex={0} aria-labelledby="care-appointments-tab" hidden={careView !== "appointments"}>
            <div className="entry">
              <CalendarDays aria-hidden="true"/>
              <div><strong>GP review</strong><p>20 Aug · 10:30 am</p></div>
              <Clock3 aria-hidden="true"/>
            </div>
            <div className="entry">
              <FileText aria-hidden="true"/>
              <div><strong>Ready for your visit</strong><p>Symptom notes and questions to bring.</p></div>
            </div>
            <p><CalendarDays aria-hidden="true"/>A little less to keep in your head.</p>
          </div>
          <div id="care-costs-panel" role="tabpanel" tabIndex={0} aria-labelledby="care-costs-tab" hidden={careView !== "costs"}>
            <div className="entry">
              <Wallet aria-hidden="true"/>
              <div><strong>Appointment expense</strong><p>20 Aug · Example entry</p></div>
              <strong>$45.00</strong>
            </div>
            <div className="entry">
              <Pill aria-hidden="true"/>
              <div><strong>Pharmacy expense</strong><p>18 Aug · Example entry</p></div>
              <strong>$12.50</strong>
            </div>
            <p><Wallet aria-hidden="true"/>Example total · $57.50 AUD</p>
          </div>
        </div>
      </div>
      <footer>
        <button type="button" onClick={onPreview} className="action">Try the free diary<ArrowUpRight aria-hidden="true"/></button>
        <details>
          <summary>What’s included<ChevronDown aria-hidden="true"/></summary>
          <ul>
            <li>Medications — doses, times and side effects.</li>
            <li>Pharmacy — refills and eScript QR codes.</li>
            <li>Everyday care — appointments, exercise and expenses.</li>
          </ul>
          <p>Example data only. No personal health information.</p>
        </details>
      </footer>
    </motion.article>
  );
}
