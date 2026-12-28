"use client";

import { useState } from "react";
import { X } from "lucide-react";

// Closing the note shrinks it to a tag instead of removing it, so the section
// always says that it is hypothetical.
export function CustomerDisclaimer() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <button
        type="button"
        // Keeps the keyboard focus here once the close button is gone.
        autoFocus
        onClick={() => setOpen(true)}
        aria-label="Hypothetical, show disclaimer"
        className="mb-10 cursor-pointer rounded-[4px] bg-white/10 px-2.5 py-1 text-sm text-white outline-none transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white"
      >
        Hypothetical
      </button>
    );
  }

  return (
    <div
      role="note"
      className="relative mb-12 rounded-[4px] bg-white/10 py-3 pr-12 pl-4 text-sm leading-normal text-white"
    >
      This section is hypothetical. These aren&rsquo;t actual companies
      contracted with Mantis, and none of them are affiliated with this site or
      endorse Mantis. The people and quotes are made up too. The closest real
      link is that Mantis&rsquo;s founder has{" "}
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
