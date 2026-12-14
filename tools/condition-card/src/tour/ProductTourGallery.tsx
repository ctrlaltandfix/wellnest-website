import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import { tourScreens } from "./product-tour-data";
import { TourArtwork } from "./TourArtwork";
import { slideDuration, useSlideTimer } from "./useSlideTimer";

type Props = {
  active: number;
  setActive: (index: number) => void;
  onExpand?: () => void;
  onClose?: () => void;
};
type ImageState = "loaded" | "error";
const count = tourScreens.length;
const motionQuery = "(prefers-reduced-motion: reduce)";

export function ProductTourGallery({ active, setActive, onExpand, onClose }: Props) {
  const id = useId();
  const expanded = Boolean(onClose);
  const galleryRef = useRef<HTMLElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const [playing, setPlaying] = useState(() => !expanded && !window.matchMedia(motionQuery).matches);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [horizontal, setHorizontal] = useState(expanded);
  const [imageStates, setImageStates] = useState<Record<string, ImageState>>({});
  const current = tourScreens[active];
  const CurrentIcon = current.icon;
  const loading = !imageStates[current.id];
  const running = playing && visible && !hovered && !focused && pageVisible && !loading;
  const advance = useCallback(() => setActive((active + 1) % count), [setActive, active]);
  const { fill, seconds } = useSlideTimer(active, running, advance);

  useEffect(() => {
    const layout = window.matchMedia("(max-width: 960px)");
    const motion = window.matchMedia(motionQuery);
    const updateLayout = () => setHorizontal(expanded || layout.matches);
    const updateMotion = () => { if (motion.matches) setPlaying(false); };
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateLayout();
    document.addEventListener("visibilitychange", updateVisibility);
    layout.addEventListener("change", updateLayout);
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.25), { threshold: 0.25 });
    if (galleryRef.current) observer.observe(galleryRef.current);
    return () => {
      layout.removeEventListener("change", updateLayout);
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer.disconnect();
    };
  }, [expanded]);

  useEffect(() => {
    const list = tabListRef.current;
    const tab = tabRefs.current[active];
    if (horizontal && list && tab) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2 });
    }
  }, [active, horizontal]);

  const selectSlide = (index: number) => {
    setActive((index + count) % count);
    setZoomed(false);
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
    const columns = horizontal ? 1 : window.matchMedia("(max-width: 1320px)").matches ? 6 : 2;
    if (event.key === "ArrowDown") next = (index + columns) % count;
    else if (event.key === "ArrowUp") next = (index - columns + count) % count;
    else if (event.key === "ArrowRight") next = (index + 1) % count;
    else if (event.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tourScreens.length - 1;
    else return;
    event.preventDefault();
    selectSlide(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  const timeLabel = loading ? "Loading…" : running ? `Next in ${seconds}s`
    : playing && (hovered || focused) ? `On hold · ${seconds}s left` : `Paused · ${seconds}s left`;
  return (
    <section ref={galleryRef} className="tour" aria-labelledby={id + "-title"} data-expanded={expanded}>
      <header>
        {!expanded && <TourArtwork/>}
        <div className="tour-kicker">Product tour</div>
        <h2 id={id + "-title"}>Take a look <em>inside.</em></h2>
        {!expanded && <p>Explore WellNest at your own pace. No sign-up needed.</p>}
        {onClose && <button type="button" autoFocus onClick={onClose} aria-label="Close product tour"><X aria-hidden="true"/></button>}
      </header>

      <div className="tour-player">
        <div className="tour-title" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <CurrentIcon aria-hidden="true"/>
          <h3>{current.label}</h3>
          <output aria-label="Current slide">{String(active+1).padStart(2,"0")} / {count}</output>
        </div>
        <p>{current.description}</p>
        <div className="tour-clock">
          <div role="progressbar" aria-label="Current slide progress" aria-valuemin={0}
            aria-valuemax={slideDuration} aria-valuenow={slideDuration - seconds} aria-valuetext={timeLabel}>
            <span ref={fill}/>
          </div>
          <span className="tour-seconds">{timeLabel}</span>
        </div>
        <div className="tour-controls">
          <button type="button" onClick={() => selectSlide(active-1)} aria-label="Previous screenshot"><ArrowLeft aria-hidden="true"/></button>
          <button type="button" className="tour-play" onClick={() => setPlaying(value => !value)}>
            {playing ? <Pause aria-hidden="true"/> : <Play aria-hidden="true"/>}
            {playing ? "Pause tour" : "Play tour"}
          </button>
          <button type="button" onClick={() => selectSlide(active+1)} aria-label="Next screenshot"><ArrowRight aria-hidden="true"/></button>
          {onExpand && <button type="button" className="tour-expand" aria-label="Expand view" onClick={() => {
            setPlaying(false); onExpand();
          }}><Maximize2 aria-hidden="true"/><span>Expand view</span></button>}
          {expanded && <button type="button" className="tour-expand" aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={() => {setZoomed(!zoomed); setPlaying(false);}}>
            {zoomed ? <ZoomOut aria-hidden="true"/> : <ZoomIn aria-hidden="true"/>}
            <span>{zoomed ? "Zoom out" : "Zoom in"}</span>
          </button>}
        </div>
      </div>

      <div ref={tabListRef} role="tablist" aria-label="WellNest product screens" className="tour-tabs">
        {tourScreens.map((screen, index) => {
          const Icon = screen.icon;
          return (
            <button key={screen.id} ref={element => { tabRefs.current[index] = element; }}
              id={`${id}-tab-${screen.id}`} role="tab" type="button" aria-selected={active === index}
              aria-controls={id + "-panel"} tabIndex={active === index ? 0 : -1}
              onClick={() => selectSlide(index)} onKeyDown={event => navigateTabs(event, index)}
              onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setPlaying(false); }}>
              <Icon aria-hidden="true"/>{screen.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="tour-view" id={id + "-panel"} aria-labelledby={`${id}-tab-${current.id}`}
        tabIndex={0} onFocus={event => setFocused(event.currentTarget.matches(":focus-visible"))} onBlur={() => setFocused(false)}
        onKeyDown={event => {
          if (zoomed || !["ArrowRight","ArrowLeft"].includes(event.key)) return;
          event.preventDefault();
          selectSlide(active + (event.key === "ArrowRight" ? 1 : -1));
        }}>
        <div className="tour-stage" data-zoom={zoomed}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onTouchStart={zoomed ? undefined : startSwipe} onTouchMove={moveSwipe} onTouchEnd={endSwipe}
          onTouchCancel={() => { swipeStart.current = null; }}>
          <div className="tour-frames">
            {tourScreens.map((screen, index) => {
              const selected = index === active;
              const state = imageStates[screen.id];
              if (!selected && index !== (active+1)%count && !state) return null;
              return (
                <figure key={screen.id} aria-hidden={!selected} data-active={selected}>
                  {selected && state !== "loaded" && <p role="status">{state === "error" ? "Screenshot unavailable. Try the next screen." : "Loading screenshot…"}</p>}
                  {state !== "error" && <img src={screen.src} alt={`WellNest ${screen.label} screenshot`}
                    width={1440} height={1335} decoding="async" loading={selected ? "eager" : "lazy"}
                    onLoad={() => setImageStates(prev => ({...prev, [screen.id]: "loaded"}))}
                    onError={() => setImageStates(prev => ({...prev, [screen.id]: "error"}))}/>}
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
