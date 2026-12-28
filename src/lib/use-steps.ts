"use client";

import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `count` the first time the element is in view, then stays
    there. Always at `count` for visitors who prefer reduced motion, and before
    any script runs. */
export function useSteps<T extends Element>(count: number, interval: number) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(count);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const intersection = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setStep(0);
        } else if (entry.intersectionRatio >= 0.35) {
          // Plays to the end from here, even if it scrolls out of view.
          intersection.disconnect();
          let next = 0;
          setStep(0);
          timer = setInterval(() => {
            next += 1;
            setStep(next);
            if (next >= count) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: [0, 0.35] },
    );
    intersection.observe(element);
    return () => {
      clearInterval(timer);
      intersection.disconnect();
    };
  }, [count, interval]);

  return [ref, step] as const;
}
