import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Asterisk, CalendarDays, Check, ChevronDown, Clock3, FileCheck2, FileText, Pill, Plus, ScanLine, Wallet } from "lucide-react";
import { useLandingReveal } from "../lib/landing-reveal";
import { createExampleHealthReport } from "../lib/example-health-report";
import "./RecordsAndCareCards.css";

export function RecordsCard({ onPreview }: { onPreview: () => void }) {
  const reveal = useLandingReveal();
  const [range, setRange] = useState<"week" | "month">("week");
  const [reportUrl, setReportUrl] = useState("");
  useEffect(() => {
    const url = URL.createObjectURL(createExampleHealthReport(range));
    setReportUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [range]);
  return (
    <motion.article {...reveal}
        aria-labelledby="records-card-title" className="records-care-card relative isolate flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-ring/20 bg-card px-ds-md py-ds-lg shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_calc(-1*var(--ds-space-md))_color-mix(in_srgb,var(--secondary)_15%,transparent)] hover:border-ring/35 hover:shadow-[inset_0_1px_0_var(--card),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-within:border-ring/35 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-500 sm:p-ds-lg lg:p-ds-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--primary)_38%,transparent),transparent_55%),linear-gradient(145deg,transparent_45%,color-mix(in_srgb,var(--muted)_40%,transparent))]" />
        <div aria-hidden="true" className="records-care-light pointer-events-none absolute -inset-ds-md -z-10 bg-[radial-gradient(ellipse_at_85%_5%,color-mix(in_srgb,var(--primary)_20%,transparent),transparent_55%)] opacity-0" />
        <div className="flex items-center justify-between gap-ds-md">
          <p className="type-caption flex items-center gap-ds-sm text-muted-foreground"><span className="h-px w-6 bg-ring/45" aria-hidden="true" />01 / APPOINTMENT-READY</p>
          <FileCheck2 aria-hidden="true" className="size-6 text-ring" strokeWidth={1.5} />
        </div>
        <h3 id="records-card-title" className="type-heading mt-ds-lg max-w-lg text-balance text-[length:calc(var(--text-heading)*0.75)] text-foreground sm:text-heading sm:text-wrap">Your records,<br />ready to share.</h3>
        <ul aria-label="Report features" className="mt-ds-md flex flex-wrap gap-x-ds-md gap-y-ds-sm sm:mt-ds-lg sm:gap-x-ds-lg">
          <li className="type-caption flex items-center gap-ds-xs text-muted-foreground"><Check className="size-4 text-ring" aria-hidden="true" />Dated PDFs</li>
          <li className="type-caption flex items-center gap-ds-xs text-muted-foreground"><Check className="size-4 text-ring" aria-hidden="true" />Print or share</li>
          <li className="type-caption flex items-center gap-ds-xs text-muted-foreground"><Check className="size-4 text-ring" aria-hidden="true" />Doctor-ready</li>
        </ul>

        <div className="relative mt-ds-lg flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-ds-md self-center rounded-lg border border-ring/10 bg-background/70 p-ds-xs sm:mt-ds-xl sm:flex-row sm:gap-0 sm:p-ds-md xl:max-w-none xl:p-ds-lg">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-ds-xl bottom-ds-md top-ds-xl rotate-2 rounded-lg border border-ring/10 bg-muted/70" />
          <figure className="relative w-full rounded-lg border border-ring/20 bg-card p-ds-md shadow-[0_var(--ds-space-md)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_14%,transparent)] transition-transform duration-300 hover:rotate-0 sm:-rotate-1 sm:p-ds-lg motion-reduce:transform-none motion-reduce:transition-none">
            <div className="flex flex-wrap items-center justify-between gap-ds-sm border-b border-border pb-ds-md sm:gap-ds-md">
              <p className="type-caption flex items-center gap-ds-sm font-semibold text-foreground"><Asterisk className="size-5 text-ring" aria-hidden="true" />WELLNEST / SUMMARY</p>
              <span className="type-caption rounded-full bg-background px-ds-sm py-ds-xs text-muted-foreground">Example data</span>
            </div>
            <div className="mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm">
              <div>
                <p className="type-label text-foreground">Your symptom history</p>
                <p className="type-caption mt-ds-xs text-muted-foreground" aria-live="polite">{range === "week" ? "12–18 August 2026" : "1–30 August 2026"}</p>
              </div>
              <div role="group" aria-label="Example report period" className="inline-flex w-full rounded-full border border-border bg-background p-ds-xs sm:w-auto">
                <button type="button" aria-pressed={range === "week"} onClick={() => setRange("week")} className="ds-button min-h-11 flex-1 px-ds-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground sm:flex-none motion-reduce:transform-none motion-reduce:transition-none">7 days</button>
                <button type="button" aria-pressed={range === "month"} onClick={() => setRange("month")} className="ds-button min-h-11 flex-1 px-ds-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground sm:flex-none motion-reduce:transform-none motion-reduce:transition-none">30 days</button>
              </div>
            </div>
            <svg viewBox="0 0 520 132" role="img" aria-label={range === "week" ? "Illustrative seven-day symptom levels on a scale from zero to ten" : "Illustrative thirty-day symptom levels on a scale from zero to ten"} className="mt-ds-lg h-24 w-full overflow-visible sm:h-32">
              <defs>
                <linearGradient id="records-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--ring)" stopOpacity="0.17" /><stop offset="100%" stopColor="var(--ring)" stopOpacity="0" /></linearGradient>
              </defs>
              <path d="M0 12H520 M0 52H520 M0 92H520 M0 132H520" fill="none" stroke="var(--border)" strokeDasharray="3 6" />
              <path d={range === "week" ? "M0 65 C32 65 45 25 86 25 S135 90 173 90 S220 42 260 42 S304 12 346 12 S397 70 433 70 S490 47 520 47 V132 H0Z" : "M0 92 C25 92 32 42 65 42 S100 65 130 65 S170 16 205 16 S245 77 280 77 S320 40 355 40 S400 93 435 93 S490 62 520 62 V132 H0Z"} fill="url(#records-chart-fill)" />
              <path d={range === "week" ? "M0 65 C32 65 45 25 86 25 S135 90 173 90 S220 42 260 42 S304 12 346 12 S397 70 433 70 S490 47 520 47" : "M0 92 C25 92 32 42 65 42 S100 65 130 65 S170 16 205 16 S245 77 280 77 S320 40 355 40 S400 93 435 93 S490 62 520 62"} fill="none" stroke="var(--ring)" strokeWidth="3" strokeLinecap="round" />
              <circle cx={range === "week" ? 346 : 205} cy={range === "week" ? 12 : 16} r="11" fill="var(--primary)" />
              <circle cx={range === "week" ? 346 : 205} cy={range === "week" ? 12 : 16} r="4" fill="var(--secondary)" />
            </svg>
            <figcaption className="type-caption mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm border-t border-border pt-ds-md text-muted-foreground"><span>Daily notes, brought together.</span><span className="flex items-center gap-ds-xs font-semibold text-ring"><FileText className="size-4" aria-hidden="true" />Dated report</span></figcaption>
          </figure>
          <p className="type-caption relative flex items-center gap-ds-sm self-end rounded-full border border-primary bg-primary px-ds-md py-ds-sm font-semibold text-primary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_15%,transparent)] sm:absolute sm:-right-px sm:bottom-ds-xl sm:rounded-r-none"><Check className="size-4" aria-hidden="true" />Appointment ready</p>
        </div>

        <div className="mt-ds-lg grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-ring/15 pt-ds-lg sm:flex sm:flex-wrap sm:gap-ds-md">
          <a href={reportUrl || undefined} target="_blank" rel="noopener noreferrer" className="records-care-action ds-button ds-button-primary group min-h-11 min-w-0 gap-ds-sm whitespace-normal border-ring/25 bg-gradient-to-b from-primary to-primary/80 px-ds-sm shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--ring)_12%,transparent)] hover:border-ring/45 hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card)_75%,transparent),0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--ring)_20%,transparent)] sm:px-ds-lg motion-reduce:transform-none motion-reduce:transition-none">View a sample report (PDF)<ArrowUpRight className="records-care-action-arrow size-4 shrink-0" aria-hidden="true" /></a>
          <a href={reportUrl || undefined} download="wellnest-example-report.pdf" aria-label="Download the example health report as a PDF" title="Download sample PDF" className="records-care-action ds-button ds-button-secondary size-11 border-ring/25 bg-card p-ds-sm text-ring shadow-[inset_0_1px_0_var(--card)] hover:border-ring/50 hover:bg-background hover:text-foreground motion-reduce:transform-none motion-reduce:transition-none"><ArrowDownToLine className="size-4" aria-hidden="true" /></a>
        </div>
        <details className="group mt-ds-md">
          <summary className="type-label -mx-ds-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-ds-sm rounded-md px-ds-sm text-muted-foreground outline-offset-4 hover:bg-ring/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">What’s included<Plus className="size-4 transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" /></summary>
          <p className="type-body border-t border-border pt-ds-md text-muted-foreground">Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team.</p>
        </details>
      </motion.article>
  );
}
