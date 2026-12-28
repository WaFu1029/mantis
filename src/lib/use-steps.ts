"use client";

import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `count` once the element is in view, and starts over the
    next time it scrolls in. Stays at `count` for visitors who prefer reduced
    motion, and before any script runs. */
export function useSteps<T extends Element>(count: number, interval: number) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(count);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    const intersection = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          stop();
          setStep(0);
        } else if (entry.intersectionRatio >= 0.35 && !timer) {
          let next = 0;
          setStep(0);
          timer = setInterval(() => {
            next += 1;
            setStep(next);
            // The timer id is kept, so it only plays once per visit.
            if (next >= count) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: [0, 0.35] },
    );
    intersection.observe(element);
    return () => {
      stop();
      intersection.disconnect();
    };
  }, [count, interval]);

  return [ref, step] as const;
}
