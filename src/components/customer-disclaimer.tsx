"use client";

import { useState } from "react";
import { X } from "lucide-react";

// Closing this leaves the caption in CustomerBar, so the section always says
// that its companies are invented.
export function CustomerDisclaimer() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div
      role="note"
      className="relative mb-12 rounded-[4px] bg-white/10 py-3 pr-12 pl-4 text-sm leading-normal text-white"
    >
      This section is hypothetical. Apart from the NBA, the companies are made
      up, and so are the quotes. None of them are Mantis customers. The NBA
      isn&rsquo;t affiliated with this site and doesn&rsquo;t endorse Mantis. Mantis&rsquo;s founder
      has{" "}
      <a
        href="https://techcrunch.com/2026/03/30/mantis-biotech-is-making-digital-twins-of-humans-to-help-solve-medicines-data-availability-problem/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
      >
        told TechCrunch
      </a>{" "}
      that one client is an NBA team, without naming it.
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Dismiss disclaimer"
        className="absolute top-2 right-2 flex size-7 cursor-pointer items-center justify-center rounded-[4px] text-white/70 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white"
      >
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
