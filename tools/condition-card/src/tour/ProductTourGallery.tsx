import { useEffect, useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Maximize2, Pause, Play, X } from "lucide-react";
import { tourScreens } from "./product-tour-data";

type Props = {
  initialSlide?: number;
  onExpand?: (slide: number) => void;
  onClose?: () => void;
};
type ImageState = "loaded" | "error";

export function ProductTourGallery({ initialSlide = 0, onExpand, onClose }: Props) {
  const id = useId();
  const galleryRef = useRef<HTMLElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const remainingTime = useRef(10000);
  const [active, setActive] = useState(initialSlide);
  const [playing, setPlaying] = useState(() => !(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches));
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [horizontal, setHorizontal] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [imageStates, setImageStates] = useState<Record<string, ImageState>>({});
  const current = tourScreens[active];
  const CurrentIcon = current.icon;
  const running = playing && visible && !hovered && !focused && pageVisible && !reducedMotion;

  useEffect(() => {
    const layout = window.matchMedia("(max-width: 1023px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateLayout = () => setHorizontal(layout.matches);
    const updateMotion = () => { setReducedMotion(motion.matches); if (motion.matches) setPlaying(false); };
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    updateLayout();
    updateMotion();
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    layout.addEventListener("change", updateLayout);
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (galleryRef.current) observer.observe(galleryRef.current);
    return () => {
      layout.removeEventListener("change", updateLayout);
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    remainingTime.current = 10000;
  }, [active, playing]);

  useEffect(() => {
    if (!running) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => {
      setActive((value) => (value + 1) % tourScreens.length);
    }, remainingTime.current);
    return () => {
      window.clearTimeout(timer);
      remainingTime.current = Math.max(0, remainingTime.current - (performance.now() - startedAt));
    };
  }, [active, playing, running]);

  useEffect(() => {
    const list = tabListRef.current;
    const tab = tabRefs.current[active];
    if (horizontal && list && tab) {
      list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.clientWidth) / 2, behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [active, horizontal, reducedMotion]);

  const selectSlide = (index: number) => {
    setActive((index + tourScreens.length) % tourScreens.length);
    setPlaying(false);
  };

  const startSwipe = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) { swipeStart.current = null; return; }
    const touch = event.touches[0];
    swipeStart.current = { x: touch.clientX, y: touch.clientY, time: performance.now() };
  };

  const moveSwipe = (event: TouchEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    if (!start) return;
    if (event.touches.length !== 1) { swipeStart.current = null; return; }
    const touch = event.touches[0];
    const dx = Math.abs(touch.clientX - start.x);
    const dy = Math.abs(touch.clientY - start.y);
    if (dy > 12 && dy > dx) swipeStart.current = null;
  };

  const endSwipe = (event: TouchEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || event.touches.length || !event.changedTouches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const elapsed = Math.max(1, performance.now() - start.time);
    const distance = Math.abs(dx);
    const threshold = Math.min(64, event.currentTarget.clientWidth * 0.16);
    if (distance > Math.abs(dy) * 1.4 && (distance > threshold || (distance > 28 && distance / elapsed > 0.4))) {
      selectSlide(active + (dx < 0 ? 1 : -1));
    }
  };

  const navigateTabs = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tourScreens.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + tourScreens.length) % tourScreens.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tourScreens.length - 1;
    else return;
    event.preventDefault();
    selectSlide(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section ref={galleryRef} aria-labelledby={`${id}-title`} data-expanded={Boolean(onClose)} className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-xl border border-ring/15 bg-card shadow-[0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_3%,transparent),0_var(--ds-space-xl)_var(--ds-space-3xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_17%,transparent)] data-[expanded=true]:max-w-none">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_90%_0%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_65%)]" />
      <header className="flex flex-col items-start justify-between gap-ds-md p-ds-md sm:flex-row sm:flex-wrap sm:items-center lg:gap-ds-lg lg:p-ds-lg">
        <div>
          <p className="type-caption mb-ds-sm flex items-center gap-ds-sm font-semibold uppercase text-muted-foreground"><span aria-hidden="true" className="size-1.5 rounded-full bg-ring" />Product tour</p>
          <h2 id={`${id}-title`} className="type-heading text-pretty text-foreground">Take a look inside.</h2>
          <p className="type-caption mt-ds-sm text-muted-foreground">Explore WellNest at your own pace.</p>
        </div>
        <div className="flex w-full items-center justify-between gap-ds-sm sm:w-auto sm:justify-start">
          <button type="button" onClick={() => selectSlide(active - 1)} aria-label="Previous screenshot" className="ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none"><ArrowLeft className="size-4" aria-hidden="true" /></button>
          <output aria-label="Current slide" aria-live={playing ? "off" : "polite"} className="type-caption min-w-16 text-center tabular-nums text-muted-foreground">{`${String(active + 1).padStart(2, "0")} / ${tourScreens.length}`}</output>
          <button type="button" onClick={() => selectSlide(active + 1)} aria-label="Next screenshot" className="ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none"><ArrowRight className="size-4" aria-hidden="true" /></button>
          {onClose && <button type="button" autoFocus onClick={onClose} aria-label="Close product tour" className="ds-button ds-button-secondary ml-ds-sm size-11 border-border bg-background p-ds-sm text-foreground hover:bg-muted motion-reduce:transition-none"><X className="size-5" aria-hidden="true" /></button>}
        </div>
      </header>

      <div className="ds-tabs grid gap-0 lg:grid-cols-[224px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="flex min-w-0 flex-col px-ds-md pb-ds-sm md:px-ds-lg md:pb-ds-md lg:pb-ds-xl">
          <p className="type-caption mb-ds-sm hidden px-ds-sm font-semibold uppercase text-muted-foreground lg:block">Explore</p>
          <div ref={tabListRef} role="tablist" aria-label="WellNest product screens" aria-orientation={horizontal ? "horizontal" : "vertical"} className="ds-tab-list relative snap-x snap-proximity scroll-px-ds-xs flex-row gap-ds-xs overflow-x-auto overscroll-x-contain border-0 p-ds-xs [scrollbar-width:none] lg:snap-none lg:flex-col lg:overflow-x-visible lg:p-0">
            {tourScreens.map((screen, index) => {
              const Icon = screen.icon;
              return (
                <button key={screen.id} ref={(element) => { tabRefs.current[index] = element; }} id={`${id}-tab-${screen.id}`} role="tab" type="button" aria-selected={active === index} aria-controls={`${id}-panel`} tabIndex={active === index ? 0 : -1} onClick={() => selectSlide(index)} onKeyDown={(event) => navigateTabs(event, index)} className={`ds-tab group relative flex min-h-11 shrink-0 snap-center items-center gap-ds-sm whitespace-nowrap rounded-md border-0 bg-transparent px-ds-md py-ds-sm text-left text-muted-foreground shadow-none transition-[background-color,color,box-shadow] duration-300 hover:bg-background hover:text-foreground hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ring)_12%,transparent)] active:bg-muted aria-selected:bg-secondary aria-selected:bg-[linear-gradient(115deg,color-mix(in_srgb,var(--ring)_40%,var(--secondary)),var(--secondary))] aria-selected:text-secondary-foreground aria-selected:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--primary)_20%,transparent),0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_12%,transparent)] focus-visible:outline-ring lg:gap-ds-md motion-reduce:transition-none ${screen.className}`}>
                  <Icon className="size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-ring group-aria-selected:text-primary motion-reduce:transition-none" strokeWidth={1.6} aria-hidden="true" />
                  <span className="type-label font-medium group-aria-selected:font-semibold">{screen.label}</span>
                  <ChevronRight className="ml-auto hidden size-3.5 shrink-0 text-primary opacity-0 transition-opacity duration-300 group-aria-selected:opacity-100 lg:block motion-reduce:transition-none" aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <p className="type-caption mt-auto hidden px-ds-sm pt-ds-xl text-muted-foreground/75 lg:block">No sign-up needed.</p>
        </aside>

        <div className="min-w-0 px-ds-sm pb-ds-sm md:px-ds-md md:pb-ds-md lg:pl-0">
          <section id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${current.id}`} tabIndex={0} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }} onKeyDown={(event) => { if (event.target !== event.currentTarget) return; if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); selectSlide(active + (event.key === "ArrowRight" ? 1 : -1)); } }} className="ds-tab-panel relative isolate overflow-hidden rounded-lg border border-secondary-foreground/10 bg-secondary p-ds-sm text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-ds-md">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_70%)]" />
            <div onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }} onTouchStart={startSwipe} onTouchMove={moveSwipe} onTouchEnd={endSwipe} onTouchCancel={() => { swipeStart.current = null; }} className="relative isolate aspect-[4/3] w-full touch-pan-y touch-pinch-zoom select-none overflow-hidden rounded-md border border-secondary-foreground/10 bg-secondary shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_color-mix(in_srgb,var(--secondary)_65%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_4%,transparent)] sm:aspect-[3/2] lg:aspect-[16/10]">
              {tourScreens.map((screen, index) => {
                const selected = index === active;
                const state = imageStates[screen.id];
                const shouldLoad = selected || index === (active + 1) % tourScreens.length || Boolean(state);
                return (
                  <figure key={screen.id} aria-hidden={!selected} data-active={selected} className={`pointer-events-none absolute inset-0 m-0 opacity-0 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[active=true]:z-10 data-[active=true]:opacity-100 sm:duration-700 sm:motion-safe:translate-y-ds-xs sm:motion-safe:scale-[1.018] sm:motion-safe:blur-[1px] sm:motion-safe:data-[active=true]:translate-y-0 sm:motion-safe:data-[active=true]:scale-100 sm:motion-safe:data-[active=true]:blur-none motion-reduce:transition-none lg:duration-1000 ${screen.className}-preview`}>
                    {selected && state !== "loaded" && <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-ds-lg">
                      <p role="status" className="type-caption text-center text-secondary-foreground/75">{state === "error" ? "Screenshot unavailable. Please try again later." : "Loading screenshot…"}</p>
                    </div>}
                    {shouldLoad && screen.src && state !== "error" && <img src={screen.src} alt={`WellNest ${screen.label} screenshot`} width={1600} height={1000} decoding="async" loading={selected ? "eager" : "lazy"} data-loaded={state === "loaded"} onLoad={() => setImageStates((previous) => ({ ...previous, [screen.id]: "loaded" }))} onError={(event) => { event.currentTarget.hidden = true; setImageStates((previous) => ({ ...previous, [screen.id]: "error" })); }} className="absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-opacity duration-300 ease-out data-[loaded=true]:opacity-100 sm:duration-700 motion-reduce:transition-none lg:object-top" />}
                  </figure>
                );
              })}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-secondary-foreground/5" />
            </div>

            <div className="flex flex-col items-start justify-between gap-ds-sm px-ds-sm pb-ds-xs pt-ds-md sm:flex-row sm:items-center sm:gap-ds-md md:px-0 lg:flex-wrap">
              <div aria-live={playing ? "off" : "polite"} aria-atomic="true" className="min-w-0">
                <h3 className="type-body flex items-center gap-ds-sm font-semibold text-secondary-foreground"><CurrentIcon className="size-4 text-primary" strokeWidth={1.6} aria-hidden="true" />{current.label}</h3>
                <p className="type-caption mt-ds-xs min-h-[3lh] max-w-lg text-pretty text-secondary-foreground/75 sm:min-h-0">{current.description}</p>
              </div>
              {onExpand && <button type="button" onClick={() => { setPlaying(false); onExpand(active); }} className="ds-button ds-button-secondary min-h-11 w-full shrink-0 gap-ds-sm border-secondary-foreground/20 px-ds-md text-secondary-foreground hover:border-primary/40 hover:bg-secondary-foreground/10 hover:text-secondary-foreground focus-visible:outline-primary sm:w-auto motion-reduce:transform-none motion-reduce:transition-none">Expand view<Maximize2 className="size-3.5" aria-hidden="true" /></button>}
            </div>
          </section>
        </div>
      </div>

      <footer className="grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-border/75 px-ds-md py-ds-sm sm:flex sm:flex-wrap sm:gap-ds-md lg:px-ds-lg">
        <p className="type-caption text-muted-foreground">Provided screenshots · Non-interactive previews</p>
        <div role="progressbar" aria-label="Product tour slide progress" aria-valuemin={1} aria-valuemax={tourScreens.length} aria-valuenow={active + 1} aria-valuetext={`${active + 1} of ${tourScreens.length}: ${current.label}`} className="order-last col-span-2 flex w-full items-center gap-ds-xs pb-ds-xs sm:order-none sm:max-w-xs sm:flex-1 sm:pb-0">
          {tourScreens.map((screen, index) => (
            <span key={screen.id} data-complete={index < active} className={`relative h-0.5 min-w-0 flex-1 overflow-hidden rounded-full bg-border transition-colors duration-300 data-[complete=true]:bg-ring/35 motion-reduce:transition-none ${screen.className}-progress`}>
              {index === active && <span key={`${active}-${playing}`} data-playing={playing} data-running={running} className="wellnest-tour-progress-fill pointer-events-none absolute inset-0 origin-left rounded-full bg-ring" />}
            </span>
          ))}
        </div>
        <button type="button" disabled={reducedMotion} aria-pressed={playing} onClick={() => setPlaying((value) => !value)} className="ds-button min-h-11 gap-ds-sm px-ds-sm text-muted-foreground hover:text-foreground aria-pressed:text-foreground motion-reduce:transition-none">
          {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
          {reducedMotion ? "Manual tour" : playing ? "Pause tour" : "Play tour"}
        </button>
      </footer>
    </section>
  );
}
