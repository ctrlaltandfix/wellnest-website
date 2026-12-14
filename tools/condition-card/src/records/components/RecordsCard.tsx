import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Check, ChevronDown, FileText } from "lucide-react";
import { useLandingReveal } from "../lib/landing-reveal";
import { createExampleHealthReport } from "../lib/example-health-report";
import { CardArtwork } from "./CardArtwork";

type Range = "week" | "month";
// The four dated observations in the sample PDF are the same in both views.
const levels = {
  week: [6, 6.5, 4, 5, 7, 4.5, 5],
  month: [3, 3.5, 5, 4, 4.5, 6, 4.5, 4, 5, 5.5, 5, 6, 6.5, 4, 5, 7, 4.5, 5, 4, 3, 3.5, 4, 6, 5.5, 4.5, 4, 5, 4, 3, 4],
};

function SymptomChart({ range }: { range: Range }) {
  const week = range === "week";
  const data = levels[range];
  const x = (i: number) => 100 * i / (data.length - 1);
  const y = (v: number) => 100 - v * 10;
  const peak = data.indexOf(Math.max(...data));
  const dates = week ? [12, 13, 14, 15, 16, 17, 18] : [1, 6, 11, 16, 21, 26, 30];
  const curve = data.reduce((path, v, i) => {
    if (!i) return `M0 ${y(v)}`;
    const mid = (x(i) + x(i - 1)) / 2;
    return path + ` C${mid} ${y(data[i-1])} ${mid} ${y(v)} ${x(i)} ${y(v)}`;
  }, "");
  return (
    <div className="trend" role="img" aria-label={`Example symptom levels from ${dates[0]} to ${dates[6]} August. Highest level 7 out of 10 on 16 August.`}>
      <div className="plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="records-chart-fill" x2="0" y2="1">
              <stop stopColor="#42c68c" stopOpacity=".55" />
              <stop offset="1" stopColor="#d4ff95" stopOpacity=".12" />
            </linearGradient>
          </defs>
          <path d="M0 15H100M0 40H100M0 65H100M0 90H100" stroke="#d9e7df" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>
          <path d={curve + " V100 H0Z"} fill="url(#records-chart-fill)"/>
          <path d={curve} fill="none" stroke="#10835e" strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
        </svg>
        {data.map((v,i) => (week || i === peak) &&
          <span key={i} className={i === peak ? "point peak" : "point"} style={{left: x(i)+"%", top: y(v)+"%"}}>
            {i === peak && <b>{v}/10</b>}
          </span>)}
      </div>
      <div className="dates">{dates.map(day => <span key={day} style={{left:x(day - dates[0])+"%"}}>{day}</span>)}</div>
    </div>
  );
}

export function RecordsCard() {
  const reveal = useLandingReveal();
  const [range, setRange] = useState<Range>("week");
  const [reportUrl, setReportUrl] = useState("");
  useEffect(() => {
    const url = URL.createObjectURL(createExampleHealthReport(range));
    setReportUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [range]);
  return (
    <motion.article {...reveal} aria-labelledby="records-card-title" className="records-care-card report">
      <header>
        <CardArtwork kind="report" />
        <h3 id="records-card-title">Your records,<br/><span>ready to share.</span></h3>
        <ul aria-label="Report features">
          {["Dated PDFs", "Print or share", "Doctor-ready"].map(item =>
            <li key={item}><Check aria-hidden="true"/>{item}</li>)}
        </ul>
      </header>
      <figure className="demo">
        <div className="demo-heading">
          <div>
            <h4>Your symptom history</h4>
            <p aria-live="polite">{range === "week" ? "12–18 August 2026" : "1–30 August 2026"}</p>
          </div>
          <div role="group" aria-label="Example report period" className="switcher">
            <button type="button" aria-pressed={range === "week"} onClick={() => setRange("week")}>7 days</button>
            <button type="button" aria-pressed={range === "month"} onClick={() => setRange("month")}>30 days</button>
          </div>
        </div>
        <SymptomChart range={range}/>
        <figcaption><span><FileText aria-hidden="true"/>Example report</span><strong><Check aria-hidden="true"/>Appointment ready</strong></figcaption>
      </figure>
      <footer>
        <a href={reportUrl || undefined} target="_blank" rel="noopener noreferrer" className="action">View sample report (PDF)<ArrowUpRight aria-hidden="true"/></a>
        <a href={reportUrl || undefined} download="wellnest-example-report.pdf" aria-label="Download the example health report as a PDF" title="Download sample PDF" className="download"><ArrowDownToLine aria-hidden="true"/></a>
        <details>
          <summary>What’s included<ChevronDown aria-hidden="true"/></summary>
          <p>Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team.</p>
        </details>
      </footer>
    </motion.article>
  );
}
