import { useEffect, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Asterisk, CalendarDays, Check, ChevronDown, Clock3, FileCheck2, FileText, Pill, Plus, ScanLine, Wallet } from "lucide-react";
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
        aria-labelledby="care-card-title" className="records-care-card relative isolate flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-ring bg-secondary px-ds-md py-ds-lg text-secondary-foreground shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_calc(-1*var(--ds-space-md))_color-mix(in_srgb,var(--secondary)_24%,transparent)] hover:border-primary/40 hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary)_12%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_32%,transparent)] focus-within:border-primary/40 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-500 sm:p-ds-lg lg:p-ds-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_65%),radial-gradient(ellipse_at_0%_100%,color-mix(in_srgb,var(--primary)_9%,transparent),transparent_60%)]" />
        <div aria-hidden="true" className="records-care-light pointer-events-none absolute -inset-ds-md -z-10 bg-[radial-gradient(ellipse_at_85%_5%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_60%)] opacity-0" />
        <div className="flex items-center justify-end gap-ds-md">
          <span className="flex size-6 items-center justify-center rounded-full border border-primary/40"><Plus className="size-4 text-primary" aria-hidden="true" /></span>
        </div>
        <h3 id="care-card-title" className="type-heading -mt-ds-sm max-w-xl text-balance text-[length:calc(var(--text-heading)*0.75)] text-secondary-foreground sm:text-heading sm:text-wrap">Medications, appointments and <span className="text-primary">health costs.</span></h3>
        <ul aria-label="Everyday care features" className="mt-ds-md flex flex-wrap gap-x-ds-md gap-y-ds-sm sm:mt-ds-lg sm:gap-x-ds-lg">
          <li className="type-caption text-secondary-foreground/75">Daily routines</li>
          <li className="type-caption border-l border-secondary-foreground/25 pl-ds-md text-secondary-foreground/75 sm:pl-ds-lg">eScripts &amp; refills</li>
          <li className="type-caption border-l border-secondary-foreground/25 pl-ds-md text-secondary-foreground/75 sm:pl-ds-lg">Exercise log</li>
        </ul>

        <div className="ds-tabs mt-ds-lg w-full max-w-3xl flex-1 gap-0 self-center rounded-lg border border-secondary-foreground/15 bg-secondary/40 p-ds-sm text-secondary-foreground sm:mt-ds-xl sm:p-ds-md xl:max-w-none xl:p-ds-lg">
          <div className="mb-ds-lg flex flex-wrap items-center justify-between gap-ds-sm">
            <p className="type-label text-secondary-foreground">Your day, at a glance.</p>
            <span className="type-caption text-secondary-foreground/60">Interactive example</span>
          </div>
          <div role="tablist" aria-label="Explore everyday care" onKeyDown={handleCareKeys} className="ds-tab-list mb-ds-lg flex gap-ds-xs overflow-x-auto rounded-full border border-secondary-foreground/15 bg-secondary p-ds-xs sm:grid sm:grid-cols-3 sm:overflow-visible">
            <button id="care-medications-tab" type="button" role="tab" tabIndex={careView === "medications" ? 0 : -1} aria-selected={careView === "medications"} aria-controls="care-medications-panel" onClick={() => setCareView("medications")} className="ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label">Medications</button>
            <button id="care-appointments-tab" type="button" role="tab" tabIndex={careView === "appointments" ? 0 : -1} aria-selected={careView === "appointments"} aria-controls="care-appointments-panel" onClick={() => setCareView("appointments")} className="ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label">Appointments</button>
            <button id="care-costs-tab" type="button" role="tab" tabIndex={careView === "costs" ? 0 : -1} aria-selected={careView === "costs"} aria-controls="care-costs-panel" onClick={() => setCareView("costs")} className="ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label">Health costs</button>
          </div>

          <div id="care-medications-panel" role="tabpanel" tabIndex={0} aria-labelledby="care-medications-tab" hidden={careView !== "medications"} className="ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            <div className="flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring"><Pill className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
              <div className="min-w-0 flex-1"><p className="type-label">Daily medication</p><p className="type-caption mt-ds-xs text-muted-foreground">As prescribed · 8:00 am</p></div>
              <button type="button" aria-label={doseTaken ? "Reset the example medication entry" : "Mark the example medication as taken"} aria-pressed={doseTaken} onClick={() => setDoseTaken(!doseTaken)} className="ds-button size-11 shrink-0 rounded-full border border-input bg-background p-ds-sm text-muted-foreground hover:bg-primary aria-pressed:border-success aria-pressed:bg-success aria-pressed:text-success-foreground motion-reduce:transition-none">{doseTaken ? <Check className="size-5" aria-hidden="true" /> : <Plus className="size-5" aria-hidden="true" />}</button>
            </div>
            <div className="mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary"><ScanLine className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
              <div><p className="type-label text-secondary-foreground">eScripts &amp; refills</p><p className="type-caption mt-ds-xs text-secondary-foreground/65">QR codes and refill notes, together.</p></div>
            </div>
            <p aria-live="polite" className="type-caption mt-ds-md flex items-center gap-ds-sm text-primary"><Check className="size-4" aria-hidden="true" />{doseTaken ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."}</p>
          </div>

          <div id="care-appointments-panel" role="tabpanel" tabIndex={0} aria-labelledby="care-appointments-tab" hidden={careView !== "appointments"} className="ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            <div className="flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring"><CalendarDays className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
              <div><p className="type-label">GP review</p><p className="type-caption mt-ds-xs text-muted-foreground">20 Aug · 10:30 am</p></div>
              <Clock3 className="ml-auto size-5 shrink-0 text-ring" aria-hidden="true" />
            </div>
            <div className="mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary"><FileText className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
              <div><p className="type-label text-secondary-foreground">Ready for your visit</p><p className="type-caption mt-ds-xs text-secondary-foreground/65">Symptom notes and questions to bring.</p></div>
            </div>
            <p className="type-caption mt-ds-md flex items-center gap-ds-sm text-primary"><CalendarDays className="size-4" aria-hidden="true" />A little less to keep in your head.</p>
          </div>

          <div id="care-costs-panel" role="tabpanel" tabIndex={0} aria-labelledby="care-costs-tab" hidden={careView !== "costs"} className="ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            <div className="flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring"><Wallet className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
              <div className="flex-1"><p className="type-label">Appointment expense</p><p className="type-caption mt-ds-xs text-muted-foreground">20 Aug · Example entry</p></div><span className="type-label">$45.00</span>
            </div>
            <div className="mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary"><Pill className="size-5" aria-hidden="true" strokeWidth={1.5} /></span>
              <div className="flex-1"><p className="type-label text-secondary-foreground">Pharmacy expense</p><p className="type-caption mt-ds-xs text-secondary-foreground/65">18 Aug · Example entry</p></div><span className="type-label text-secondary-foreground">$12.50</span>
            </div>
            <p className="type-caption mt-ds-md flex items-center gap-ds-sm text-primary"><Wallet className="size-4" aria-hidden="true" />Example total: $57.50 AUD</p>
          </div>
        </div>

        <button type="button" onClick={onPreview} className="records-care-action ds-button group mt-ds-lg flex min-h-11 w-full items-center justify-between gap-ds-md whitespace-normal rounded-none border-0 border-t border-secondary-foreground/15 p-0 pt-ds-lg text-left text-secondary-foreground/85 hover:border-primary/40 hover:text-primary focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none">
          <span className="type-label">The everyday, a little more organised.</span>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/45 bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary)_18%,transparent)] group-hover:border-primary/75 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="records-care-action-arrow size-5" aria-hidden="true" /></span>
        </button>
        <details className="group mt-ds-md">
          <summary className="type-label -mx-ds-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-ds-sm rounded-md px-ds-sm text-secondary-foreground/70 outline-offset-4 hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">What’s included<ChevronDown className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary>
          <ul className="space-y-ds-sm border-t border-secondary-foreground/15 pt-ds-md">
            <li className="type-body text-secondary-foreground/75">Medications — doses, times and side effects.</li>
            <li className="type-body text-secondary-foreground/75">Pharmacy — refills and eScript QR codes.</li>
            <li className="type-body text-secondary-foreground/75">Everyday care — appointments, exercise and expenses.</li>
          </ul>
        </details>
        <p className="type-caption mt-ds-xs text-secondary-foreground/50">Example data only. No personal health information.</p>
      </motion.article>
  );
}
