"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type ColorBand = {
  name: string;
  hex: string;
  /** Light colors take dark labels. */
  light?: boolean;
};

// The palette as equal solid bands. Each band copies its hex on click and
// confirms in place of the label.
export function ColorBands({ colors }: { colors: ColorBand[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      return;
    }
    setCopied(hex);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1400);
  }

  return (
    <div className="flex min-h-[420px] flex-1 flex-col lg:min-h-[640px]">
      {colors.map(({ name, hex, light }) => (
        <button
          key={hex}
          type="button"
          onClick={() => copy(hex)}
          style={{ backgroundColor: hex }}
          className={cn(
            "group flex flex-1 cursor-pointer items-center justify-end px-4 text-[13px] font-medium tracking-wide focus-visible:outline-2 focus-visible:-outline-offset-4 sm:px-6",
            light
              ? "text-ink focus-visible:outline-ink"
              : "text-white focus-visible:outline-white",
            // The page is this same off-white, so the band needs an edge.
            hex === "#F5F5F7" && "border border-b-0 border-neutral-300",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "rounded-[4px] px-2 py-1 transition-colors",
              light ? "group-hover:bg-ink/10" : "group-hover:bg-white/15",
            )}
          >
            {copied === hex ? "Copied" : hex}
          </span>
          <span className="sr-only">
            Copy {name}, {hex}
          </span>
        </button>
      ))}
    </div>
  );
}
