import { useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, FileText, Maximize2, ShieldCheck, X, ZoomIn, ZoomOut } from "lucide-react";
import { VisitArtwork } from "./VisitArtwork";

// Dated sample entries in landing/pain-report-preview.webp, oldest first.
const entries = [
  { date: "6 Jun", score: 3 },
  { date: "6 Jun", score: 6, note: "Organising the house to move" },
  { date: "24 Jun", score: 7, note: "Swelling pressure pain" },
  { date: "26 Jun", score: 5 },
  { date: "9 Jul", score: 8 },
  { date: "10 Jul", score: 7 },
  { date: "19 Aug", score: 7, note: "Long drive this morning" },
  { date: "8 Sep", score: 5 },
];
const scores = entries.map(entry => entry.score);
const average = scores.reduce((sum, score) => sum + score, 0) / entries.length;

export function AppointmentCard({ base }: { base: string }) {
  const [active, setActive] = useState(6);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const entry = entries[active];

  return (
    <article aria-labelledby="visit-title">
      <div className="visit-copy">
        <header>
          <VisitArtwork/>
          <p className="eyebrow"><CalendarDays aria-hidden="true"/>Appointment prep</p>
          <h2 id="visit-title">Walk into your <br/>next appointment with <strong>more than a memory.</strong></h2>
        </header>
        <p className="intro">WellNest brings your daily notes into one report. Show your care team when symptoms changed, how severe they were and what you were doing that day.</p>
        <a className="trial" href={base + "/pricing"}>Try WellNest free <ArrowUpRight aria-hidden="true"/></a>
        <p className="privacy"><ShieldCheck aria-hidden="true"/>Your records. Your choice when to share.</p>
      </div>

      <section className="report" aria-labelledby="report-title">
        <div className="report-heading">
          <div>
            <p className="sample">Example report</p>
            <h3 id="report-title">Pain summary</h3>
          </div>
          <button className="expand" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            <Maximize2 aria-hidden="true"/>View full report
          </button>
        </div>
        <dl>
          <div><dt>Entries</dt><dd>{entries.length}</dd></div>
          <div><dt>Average pain</dt><dd>{average.toFixed(1)}<small>/10</small></dd></div>
          <div><dt>Highest pain</dt><dd>{Math.max(...scores)}<small>/10</small></dd></div>
        </dl>
        <div className="chart-title"><b>Pain by entry</b><span>6 Jun – 8 Sep 2026</span></div>
        <div className="bars" role="group" aria-label="Select a pain entry to read its notes">
          {entries.map(({score,date}, index) => (
            <button key={index} type="button" aria-pressed={active === index}
              aria-label={`${date} 2026, pain ${score} out of 10`}
              onClick={() => setActive(index)}>
              <span className="column"><span style={{height: score * 10 + "%"}}>{score}</span></span>
              <span className="date">{date}</span>
            </button>
          ))}
        </div>
        <div className="note" aria-live="polite" aria-atomic="true">
          <FileText aria-hidden="true"/>
          <div><b>{entry.date} 2026 · Pain {entry.score}/10</b>
            <p>{entry.note ? `“${entry.note}”` : "No note recorded for this entry."}</p>
          </div>
        </div>
      </section>

      <dialog ref={dialog} aria-labelledby="visit-dialog-title" onClose={() => setZoom(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="toolbar">
          <b id="visit-dialog-title">Sample pain report</b>
          <button type="button" aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut aria-hidden="true"/> : <ZoomIn aria-hidden="true"/>}
          </button>
          <button type="button" aria-label="Close report" onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button>
        </div>
        <div className="paper" tabIndex={0}>
          <img className={zoom ? "zoom" : ""} src={base + "/landing/pain-report-preview.webp"}
            loading="lazy" width="1440" height="1361" alt="Preview of the eight pain entries and notes shown in the interactive summary, prepared 17 November 2026."/>
        </div>
      </dialog>
    </article>
  );
}
