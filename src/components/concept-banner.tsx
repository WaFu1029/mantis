"use client";

import { X } from "lucide-react";
import { STORAGE_KEY } from "@/lib/concept-banner";

// This is a redesign concept, not Mantis Biotech's real site. Closing the note
// hides it for the rest of the visit; it returns in a new tab or window.
export function ConceptBanner() {
  function dismiss() {
    document.documentElement.dataset.bannerDismissed = "";
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage can be blocked. The banner still closes until the next reload.
    }
  }

  return (
    <div
      role="note"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-neutral-950 px-12 py-2 text-center text-[13px] font-medium text-white in-data-banner-dismissed:hidden"
    >
      This is an unofficial redesign concept by Warren Fu, and not affiliated with
      Mantis Biotech.{" "}
      <a
        href="https://mantisbiotech.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
      >
        See the original here
      </a>
      .
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] text-white/70 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white"
      >
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
