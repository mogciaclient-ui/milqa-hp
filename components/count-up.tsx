"use client";

import { useEffect, useRef, useState } from "react";

export function CountUp({ value }: { value: number }) {
  const element = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const target = element.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!target || motion.matches || !("IntersectionObserver" in window)) return;

    let frame = 0;
    let delay: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let running = false;
    let completed = false;

    const clearDelay = () => {
      clearTimeout(delay);
      delay = undefined;
    };
    const begin = () => {
      if (!visible || running || completed || motion.matches) return;
      running = true;
      setDisplay(0);
      let start: number | undefined;
      const tick = (now: number) => {
        start ??= now;
        const progress = Math.min((now - start) / 2600, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 2))));
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          completed = true;
          running = false;
          observer.disconnect();
        }
      };
      frame = requestAnimationFrame(tick);
    };
    // Wait until scrolling settles, rather than spending the animation during transit.
    const schedule = () => {
      clearDelay();
      if (visible && !running && !completed) delay = setTimeout(begin, 350);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.99;
      if (visible) {
        schedule();
      } else {
        clearDelay();
        if (running && !completed) {
          cancelAnimationFrame(frame);
          running = false;
          setDisplay(value);
        }
      }
    }, {
      threshold: [0, 1],
      rootMargin: `-${Math.round(window.innerHeight * 0.15)}px 0px -${Math.round(window.innerHeight * 0.25)}px 0px`,
    });
    const showFinal = () => {
      if (!motion.matches) return;
      clearDelay();
      cancelAnimationFrame(frame);
      completed = true;
      running = false;
      observer.disconnect();
      setDisplay(value);
    };
    observer.observe(target);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", showFinal);
    return () => {
      observer.disconnect();
      clearDelay();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", showFinal);
    };
  }, [value]);

  return <span ref={element} className="count-up" data-value={value} aria-label={String(value)}><span className="count-up-value" aria-hidden="true">{display}</span></span>;
}
