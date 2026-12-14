import { useLayoutEffect, useRef, useState } from "react";

export const slideDuration = 10;

// The bar, second count and advance all use the same clock. Suspending playback
// retains the fraction left on this slide, even across several pauses.
export function useSlideTimer(index: number, running: boolean, advance: () => void) {
  const fill = useRef<HTMLSpanElement>(null);
  const remaining = useRef(slideDuration * 1000);
  const [seconds, setSeconds] = useState(slideDuration);

  useLayoutEffect(() => {
    remaining.current = slideDuration * 1000;
    setSeconds(slideDuration);
    if (fill.current) fill.current.style.transform = "scaleX(0)";
  }, [index]);

  useLayoutEffect(() => {
    if (!running) return;
    const end = performance.now() + remaining.current;
    let frame: number;
    let displayed = -1;
    const tick = () => {
      const left = Math.max(0, end - performance.now());
      if (!left) {
        advance();
        return;
      }
      if (fill.current) fill.current.style.transform = `scaleX(${1 - left / (slideDuration * 1000)})`;
      const next = Math.ceil(left / 1000);
      if (displayed !== next) { displayed = next; setSeconds(next); }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      remaining.current = Math.max(0, end - performance.now());
    };
  }, [index, running, advance]);

  return { fill, seconds };
}
