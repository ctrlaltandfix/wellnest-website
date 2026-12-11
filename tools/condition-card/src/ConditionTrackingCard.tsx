import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Activity, ArrowUpRight, Asterisk, Check, ChevronDown, Pause, Play } from "lucide-react";

type Props = { onPreview: () => void };
type Condition = "pain" | "asthma" | "epilepsy";

type ChartPoint = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
type WeekValues = readonly [number, number, number, number, number, number, number];
const week = [
  { key: "mon", day: "Monday" }, { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" }, { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" }, { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" },
] as const;

function createChart(values: WeekValues, min: number, max: number, discrete = false) {
  const points = week.map((day, index) => ({
    ...day, value: values[index], x: 12 + index * 116,
    y: 232 - (values[index] - min) / (max - min) * 208,
  }));
  const path = points.reduce((result, point, index) => {
    if (index === 0) return `M${point.x} ${point.y}`;
    const previous = points[index - 1];
    if (discrete) return `${result} H${(previous.x + point.x) / 2} V${point.y} H${point.x}`;
    const middle = (previous.x + point.x) / 2;
    return `${result} C${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
  }, "");
  return {
    points: Object.fromEntries(points.map(point => [point.key, point])) as Record<ChartPoint, typeof points[number]>,
    path,
  };
}

const conditionDetails = {
  pain: {
    name: "Pain & CRPS", title: "Pain level · 0–10", metric: "Pain level",
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (value: number) => `${value}/10`,
    ...createChart([3, 7, 4, 8, 5, 6, 4], 0, 10),
  },
  asthma: {
    name: "Asthma", title: "Peak flow · L/min", metric: "Peak flow",
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (value: number) => `${value} L/min`,
    ...createChart([360, 390, 350, 420, 400, 440, 410], 200, 600),
  },
  epilepsy: {
    name: "Epilepsy", title: "Seizure entries · per day", metric: "Seizures recorded",
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (value: number) => `${value} ${value === 1 ? "seizure" : "seizures"}`,
    ...createChart([0, 1, 0, 2, 1, 0, 1], 0, 4, true),
  },
};

const nextCondition: Record<Condition, Condition> = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" };

const chartRevealEase = [0.42, 0, 0.58, 1] as const;

const chartLineReveal = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

const chartPointReveal = {
  hidden: { opacity: 0 },
  visible: (delay: number) => ({
    opacity: 1,
    transition: { delay: Math.max(0, delay), duration: delay < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const chartAreaReveal = {
  hidden: { opacity: 0 },
  visible: (instant: boolean) => ({
    opacity: 1,
    transition: { delay: instant ? 0 : 0.55, duration: instant ? 0 : 0.95, ease: chartRevealEase },
  }),
};

export function ConditionTrackingCard({ onPreview }: Props) {
  const [condition, setCondition] = useState<Condition>("pain");
  const [expanded, setExpanded] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<ChartPoint | null>(null);
  const [focusedPoint, setFocusedPoint] = useState<ChartPoint | null>(null);
  const chartRef = useRef<HTMLElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.4 });
  const chartVisible = useInView(chartRef, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const [autoCycle, setAutoCycle] = useState(() => !reducedMotion);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => document.visibilityState === "visible");

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!autoCycle || !chartVisible || !pageVisible || pointerWithin || focusWithin) return;
    const timer = window.setTimeout(() => {
      setHoveredPoint(null);
      setFocusedPoint(null);
      setCondition(current => nextCondition[current]);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [condition, autoCycle, chartVisible, pageVisible, pointerWithin, focusWithin]);

  function selectCondition(next: Condition) {
    setHoveredPoint(null);
    setFocusedPoint(null);
    setCondition(next);
  }

  const chartState = chartInView || reducedMotion ? "visible" : "hidden";
  const lineTransition = {
    pathLength: { delay: reducedMotion ? 0 : 0.08, duration: reducedMotion ? 0 : 1.8, ease: chartRevealEase },
    opacity: { duration: reducedMotion ? 0 : 0.42, ease: chartRevealEase },
  };
  const id = useId().replace(/:/g, "");
  const selected = conditionDetails[condition];
  const chartPoints = selected.points;
  const chartPath = selected.path;
  const activePointKey = hoveredPoint ?? focusedPoint;
  const activePoint = activePointKey ? chartPoints[activePointKey] : null;
  const entryPoint = activePoint ?? chartPoints.sat;
  const entryLabel = `${entryPoint.day} · ${selected.metric}: ${selected.format(entryPoint.value)}`;

  return (
    <article
      aria-labelledby={`${id}-heading`}
      onPointerEnter={event => { if (event.pointerType !== "touch") setPointerWithin(true); }}
      onPointerLeave={() => setPointerWithin(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
      }}
      className="relative isolate mb-ds-xl overflow-hidden rounded-xl border border-ring bg-secondary bg-[radial-gradient(ellipse_at_0%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_60%),radial-gradient(ellipse_at_100%_100%,color-mix(in_srgb,var(--ring)_35%,transparent),transparent_55%)] text-secondary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_10%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_18%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_12%,transparent)] lg:mb-ds-2xl"
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-ds-xl right-ds-xl top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="grid items-center gap-ds-lg p-ds-md sm:gap-ds-xl sm:p-ds-lg md:p-ds-xl md:max-lg:gap-ds-lg lg:grid-cols-[0.85fr_1.15fr] lg:gap-ds-2xl lg:p-ds-2xl">
        <div className="min-w-0">
          <p className="type-caption mb-ds-md flex items-center gap-ds-sm text-secondary-foreground/70 sm:mb-ds-lg">
            <Activity aria-hidden="true" className="size-4 shrink-0 text-primary" />
            CONDITION BY CONDITION. DAY BY DAY.
          </p>
          <h3 id={`${id}-heading`} className="type-heading max-w-lg text-secondary-foreground max-sm:text-[length:calc(var(--text-heading)*8/11)]">
            Track each condition <span className="text-primary">in detail.</span>
          </h3>

          <div role="group" aria-label="Choose a condition to explore" className="mt-ds-lg grid w-full max-w-full grid-cols-3 gap-ds-xs rounded-lg border border-secondary-foreground/20 bg-secondary/50 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_4%,transparent),transparent)] p-ds-xs shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_50%,transparent),0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_6%,transparent)] sm:mt-ds-xl sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full md:max-lg:mt-ds-lg">
            <button
              type="button"
              aria-pressed={condition === "pain"}
              onClick={() => selectCondition("pain")}
              className="ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none"
            >Pain &amp; CRPS</button>
            <button
              type="button"
              aria-pressed={condition === "asthma"}
              onClick={() => selectCondition("asthma")}
              className="ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none"
            >Asthma</button>
            <button
              type="button"
              aria-pressed={condition === "epilepsy"}
              onClick={() => selectCondition("epilepsy")}
              className="ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none"
            >Epilepsy</button>
          </div>

          <div className="mt-ds-lg flex flex-col items-stretch gap-ds-sm sm:mt-ds-xl sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md md:max-lg:mt-ds-lg">
            <button type="button" onClick={onPreview} className="group/preview ds-button ds-button-primary min-h-11 w-full gap-ds-sm whitespace-normal border-primary bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),transparent_75%)] px-ds-md py-ds-md shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-lg)_color-mix(in_srgb,var(--primary)_16%,transparent)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:w-auto sm:gap-ds-md sm:whitespace-nowrap sm:px-ds-lg hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_70%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none">
              Explore symptom tracking <span aria-hidden="true" className="relative flex size-4 shrink-0 items-center justify-center"><span className="pointer-events-none absolute -inset-ds-sm rounded-full border border-primary-foreground/25 bg-primary-foreground/12 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_35%,transparent)] transition-colors duration-300 group-hover/preview:border-primary-foreground/40 group-hover/preview:bg-primary-foreground/20 group-focus-visible/preview:border-primary-foreground/40 group-focus-visible/preview:bg-primary-foreground/20 motion-reduce:transition-none" /><ArrowUpRight className="relative size-4 transition-transform duration-300 ease-out group-hover/preview:-translate-y-px group-hover/preview:translate-x-px group-focus-visible/preview:-translate-y-px group-focus-visible/preview:translate-x-px motion-reduce:transform-none motion-reduce:translate-none motion-reduce:transition-none" strokeWidth={2.25} /></span>
            </button>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={`${id}-included`}
              onClick={() => setExpanded(!expanded)}
              className="ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary"
            >
              What’s included
              <ChevronDown aria-hidden="true" data-expanded={expanded} className="size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" />
            </button>
          </div>
        </div>

        <figure ref={chartRef} className="relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg">
          <div className="flex flex-wrap items-center justify-between gap-ds-sm">
            <p className="type-label flex items-center gap-ds-sm text-secondary-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
              <span>{selected.title}</span>
            </p>
            <div className="flex items-center gap-ds-xs">
              <span className="type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65">Example data</span>
              <button type="button" onClick={() => setAutoCycle(current => !current)}
                aria-label={autoCycle ? "Pause automatic condition cycling" : "Start automatic condition cycling"}
                title={autoCycle ? "Pause cycling · pauses while exploring" : "Start cycling"}
                className="ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary">
                {autoCycle ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
              </button>
            </div>
          </div>

          <div className="relative mt-ds-md max-sm:pt-ds-md">
            <div className="relative" onKeyDown={(event) => {
              if (event.key === "Escape") {
                setHoveredPoint(null);
                setFocusedPoint(null);
              }
            }}>
            <motion.svg key={condition} initial={reducedMotion ? false : "hidden"} animate={chartState} viewBox="0 0 720 250" role="img" aria-labelledby={`${id}-chart-title ${id}-chart-desc`} className="block h-auto w-full overflow-visible">
              <title id={`${id}-chart-title`}>{`${selected.name}: example entries from Monday to Sunday`}</title>
              <desc id={`${id}-chart-desc`}>{`${selected.description} These are example data, not medical advice or predicted outcomes.`}</desc>
              <defs>
                <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.18" />
                  <stop offset="65%" stopColor="var(--primary)" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${id}-grid`} x1="12" y1="0" x2="708" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--secondary-foreground)" stopOpacity="0" />
                  <stop offset="12%" stopColor="var(--secondary-foreground)" stopOpacity="0.09" />
                  <stop offset="88%" stopColor="var(--secondary-foreground)" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="var(--secondary-foreground)" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${id}-vertical-grid`} x1="0" y1="24" x2="0" y2="232" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--secondary-foreground)" stopOpacity="0" />
                  <stop offset="45%" stopColor="var(--secondary-foreground)" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="var(--secondary-foreground)" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${id}-line`} x1="12" y1="0" x2="708" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.65" />
                  <stop offset="48%" stopColor="var(--primary)" stopOpacity="0.9" />
                  <stop offset="84%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id={`${id}-guide`} x1="0" y1={entryPoint.y} x2="0" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.03" />
                </linearGradient>
                <radialGradient id={`${id}-point-halo`}>
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
                  <stop offset="55%" stopColor="var(--primary)" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </radialGradient>
                <filter id={`${id}-line-glow`} x="-10%" y="-25%" width="120%" height="150%" colorInterpolationFilters="sRGB">
                  <feGaussianBlur stdDeviation="3.5" />
                </filter>
              </defs>
              <g stroke={`url(#${id}-grid)`} strokeWidth="1" fill="none">
                <path d="M12 48H708 M12 116H708 M12 184H708" />
              </g>
              <path d="M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232" stroke={`url(#${id}-vertical-grid)`} strokeWidth="1" fill="none" />
              <motion.path variants={chartAreaReveal} custom={!!reducedMotion} d={`${chartPath} L708 232 L12 232Z`} fill={`url(#${id}-area)`} />
              <motion.path variants={chartPointReveal} custom={reducedMotion ? -1 : 1.4} d={`M${entryPoint.x} ${entryPoint.y}V250`} stroke={`url(#${id}-guide)`} strokeWidth="1" />
              <motion.path variants={chartLineReveal} transition={lineTransition} d={chartPath} fill="none" stroke="var(--primary)" strokeOpacity="0.28" strokeWidth="7" strokeLinecap="round" filter={`url(#${id}-line-glow)`} />
              <motion.path variants={chartLineReveal} transition={lineTransition} d={chartPath} fill="none" stroke={`url(#${id}-line)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <g fill="var(--secondary)" stroke="var(--primary)" strokeWidth="2" strokeOpacity="0.8">
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 0.08} cx="12" cy={chartPoints.mon.y} r="4" />
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 0.52} cx="128" cy={chartPoints.tue.y} r="4" />
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 0.78} cx="244" cy={chartPoints.wed.y} r="4" />
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 0.98} cx="360" cy={chartPoints.thu.y} r="4" />
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 1.18} cx="476" cy={chartPoints.fri.y} r="4" />
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 1.4} cx="592" cy={chartPoints.sat.y} r="4" />
                <motion.circle variants={chartPointReveal} custom={reducedMotion ? -1 : 1.82} cx="708" cy={chartPoints.sun.y} r="4" />
              </g>
              <motion.g variants={chartPointReveal} custom={reducedMotion ? -1 : 1.4}>
              <circle cx={entryPoint.x} cy={entryPoint.y} r="30" fill={`url(#${id}-point-halo)`} />
              <circle cx={entryPoint.x} cy={entryPoint.y} r="14" fill="var(--primary)" fillOpacity="0.05" stroke="var(--primary)" strokeOpacity="0.3" strokeWidth="1" />
              <circle cx={entryPoint.x} cy={entryPoint.y} r="7" fill="var(--primary)" stroke="var(--secondary)" strokeWidth="3" />
              <circle cx={entryPoint.x} cy={entryPoint.y} r="2" fill="var(--secondary-foreground)" fillOpacity="0.9" />
              </motion.g>
            </motion.svg>
              <div role="group" aria-label={`${selected.name}: explore example entries`} className="pointer-events-none absolute inset-0">
                <button type="button" aria-label={`Monday, ${selected.metric}: ${selected.format(chartPoints.mon.value)}, example entry`} aria-describedby={activePointKey === "mon" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "mon"}
                  onPointerEnter={() => setHoveredPoint("mon")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("mon")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("mon")}
                  style={{ left: `${chartPoints.mon.x / 720 * 100}%`, top: `${chartPoints.mon.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
                <button type="button" aria-label={`Tuesday, ${selected.metric}: ${selected.format(chartPoints.tue.value)}, example entry`} aria-describedby={activePointKey === "tue" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "tue"}
                  onPointerEnter={() => setHoveredPoint("tue")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("tue")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("tue")}
                  style={{ left: `${chartPoints.tue.x / 720 * 100}%`, top: `${chartPoints.tue.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
                <button type="button" aria-label={`Wednesday, ${selected.metric}: ${selected.format(chartPoints.wed.value)}, example entry`} aria-describedby={activePointKey === "wed" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "wed"}
                  onPointerEnter={() => setHoveredPoint("wed")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("wed")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("wed")}
                  style={{ left: `${chartPoints.wed.x / 720 * 100}%`, top: `${chartPoints.wed.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
                <button type="button" aria-label={`Thursday, ${selected.metric}: ${selected.format(chartPoints.thu.value)}, example entry`} aria-describedby={activePointKey === "thu" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "thu"}
                  onPointerEnter={() => setHoveredPoint("thu")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("thu")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("thu")}
                  style={{ left: `${chartPoints.thu.x / 720 * 100}%`, top: `${chartPoints.thu.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
                <button type="button" aria-label={`Friday, ${selected.metric}: ${selected.format(chartPoints.fri.value)}, example entry`} aria-describedby={activePointKey === "fri" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "fri"}
                  onPointerEnter={() => setHoveredPoint("fri")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("fri")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("fri")}
                  style={{ left: `${chartPoints.fri.x / 720 * 100}%`, top: `${chartPoints.fri.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
                <button type="button" aria-label={`Saturday, ${selected.metric}: ${selected.format(chartPoints.sat.value)}, example entry`} aria-describedby={activePointKey === "sat" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "sat"}
                  onPointerEnter={() => setHoveredPoint("sat")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("sat")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("sat")}
                  style={{ left: `${chartPoints.sat.x / 720 * 100}%`, top: `${chartPoints.sat.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
                <button type="button" aria-label={`Sunday, ${selected.metric}: ${selected.format(chartPoints.sun.value)}, example entry`} aria-describedby={activePointKey === "sun" ? `${id}-point-tooltip` : undefined} data-active={activePointKey === "sun"}
                  onPointerEnter={() => setHoveredPoint("sun")} onPointerLeave={() => setHoveredPoint(null)} onFocus={() => setFocusedPoint("sun")} onBlur={() => setFocusedPoint(null)} onClick={() => setFocusedPoint("sun")}
                  style={{ left: `${chartPoints.sun.x / 720 * 100}%`, top: `${chartPoints.sun.y / 250 * 100}%` }}
                  className="pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" />
              </div>
              <div id={`${id}-point-tooltip`} role="tooltip" aria-hidden={!activePoint} data-open={!!activePoint}
                style={{ left: `clamp(var(--ds-space-3xl), ${(activePoint?.x ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${(activePoint?.y ?? 125) / 250 * 100}%` }}
                className="pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none">
                <p className="type-label text-primary">{activePoint?.day ?? "Monday"}</p>
                <p className="type-caption text-secondary-foreground/70">{activePoint ? `${selected.metric}: ${selected.format(activePoint.value)}` : "Example entry"}</p>
              </div>
            </div>
            <div aria-hidden="true" className="flex justify-between px-ds-xs">
              <span data-active={entryPoint.key === "mon"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Mon</span>
              <span data-active={entryPoint.key === "tue"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Tue</span>
              <span data-active={entryPoint.key === "wed"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Wed</span>
              <span data-active={entryPoint.key === "thu"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Thu</span>
              <span data-active={entryPoint.key === "fri"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Fri</span>
              <span data-active={entryPoint.key === "sat"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Sat</span>
              <span data-active={entryPoint.key === "sun"} className="type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary">Sun</span>
            </div>
          </div>

          <figcaption className="mt-ds-md flex flex-col justify-between gap-ds-sm border-t border-secondary-foreground/10 pt-ds-md sm:mt-ds-lg sm:flex-row sm:items-center sm:gap-ds-md">
            <div aria-live="polite" aria-atomic="true">
              <p className="type-label text-secondary-foreground">{selected.name}</p>
              <p className="type-caption mt-ds-xs text-secondary-foreground/65">{entryLabel}</p>
            </div>
            <p className="type-caption flex shrink-0 items-center gap-ds-sm text-primary"><Asterisk aria-hidden="true" className="size-5" />Every entry adds context</p>
          </figcaption>
        </figure>
      </div>

      <div id={`${id}-included`} hidden={!expanded}>
        <ul aria-label="Included symptom tracking" className="grid gap-ds-md border-t border-secondary-foreground/15 bg-secondary/30 p-ds-md sm:p-ds-lg md:grid-cols-3 md:gap-ds-lg md:px-ds-xl md:py-ds-lg lg:px-ds-2xl">
          <li className="flex items-start gap-ds-sm lg:gap-ds-md">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary"><Check aria-hidden="true" className="size-4" /></span>
            <div><h4 className="type-label text-secondary-foreground">Pain &amp; CRPS</h4><p className="type-caption mt-ds-xs text-secondary-foreground/65">Severity, location and colour changes</p></div>
          </li>
          <li className="flex items-start gap-ds-sm max-md:border-t max-md:border-secondary-foreground/10 max-md:pt-ds-md md:border-l md:border-secondary-foreground/15 md:pl-ds-md lg:gap-ds-md lg:pl-ds-lg">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary"><Check aria-hidden="true" className="size-4" /></span>
            <div><h4 className="type-label text-secondary-foreground">Asthma</h4><p className="type-caption mt-ds-xs text-secondary-foreground/65">Peak flow, inhaler use and triggers</p></div>
          </li>
          <li className="flex items-start gap-ds-sm max-md:border-t max-md:border-secondary-foreground/10 max-md:pt-ds-md md:border-l md:border-secondary-foreground/15 md:pl-ds-md lg:gap-ds-md lg:pl-ds-lg">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary"><Check aria-hidden="true" className="size-4" /></span>
            <div><h4 className="type-label text-secondary-foreground">Seizures</h4><p className="type-caption mt-ds-xs text-secondary-foreground/65">Type, duration and recovery</p></div>
          </li>
        </ul>
      </div>
    </article>
  );
}
